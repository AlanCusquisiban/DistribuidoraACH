package com.distribuidoraach.backend.services;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.distribuidoraach.backend.models.ConvenioPrecioModel;
import com.distribuidoraach.backend.models.DetalleVentaModel;
import com.distribuidoraach.backend.models.InstitucionEducativaModel;
import com.distribuidoraach.backend.models.InventarioFeriaModel;
import com.distribuidoraach.backend.models.InventarioModel;
import com.distribuidoraach.backend.models.PagoModel;
import com.distribuidoraach.backend.models.TextoEscolarModel;
import com.distribuidoraach.backend.models.UsuarioModel;
import com.distribuidoraach.backend.models.VentaModel;
import com.distribuidoraach.backend.repositories.IConvenioPrecioRepository;
import com.distribuidoraach.backend.repositories.IDetalleVentaRepository;
import com.distribuidoraach.backend.repositories.IInstitucionEducativaRepository;
import com.distribuidoraach.backend.repositories.IInventarioFeriaRepository;
import com.distribuidoraach.backend.repositories.IInventarioRepository;
import com.distribuidoraach.backend.repositories.IPagoRepository;
import com.distribuidoraach.backend.repositories.ITextoEscolarRepository;
import com.distribuidoraach.backend.repositories.IUsuarioRepository;
import com.distribuidoraach.backend.repositories.IVentaRepository;

@Service
public class VentaService {

    @Autowired
    IVentaRepository ventaRepository;

    @Autowired
    IDetalleVentaRepository detalleRepository;

    @Autowired
    IPagoRepository pagoRepository;

    @Autowired
    IInstitucionEducativaRepository colegioRepository;

    @Autowired
    IUsuarioRepository usuarioRepository;

    @Autowired
    ITextoEscolarRepository textoRepository;

    @Autowired
    IConvenioPrecioRepository convenioRepository;

    @Autowired
    IInventarioRepository inventarioRepository;

    @Autowired
    IInventarioFeriaRepository inventarioFeriaRepository;

    @Autowired
    ComprobanteElectronicoService comprobanteService;

    public ArrayList<VentaModel> listarTodos() {
        return (ArrayList<VentaModel>) ventaRepository.findAll();
    }

    public ArrayList<DetalleVentaModel> listarDetalles(Long idVenta) {
        return detalleRepository.findByVentaIdVenta(idVenta);
    }

    @Transactional
    public VentaModel registrarVenta(Map<String, Object> datos) {
        Long idColegio = ((Number) datos.get("idColegio")).longValue();
        Long idUsuario = ((Number) datos.get("idUsuario")).longValue();
        Long idFeria = datos.get("idFeria") != null ? ((Number) datos.get("idFeria")).longValue() : null;
        String metodoPago = String.valueOf(datos.get("metodoPago"));
        String codigoOperacion = datos.get("codigoOperacion") != null ? String.valueOf(datos.get("codigoOperacion")) : "";
        String estadoPago = datos.get("estadoPago") != null ? String.valueOf(datos.get("estadoPago")) : "Validado";

        if (!metodoPago.equalsIgnoreCase("Efectivo") && codigoOperacion.trim().isEmpty()) {
            throw new RuntimeException("El código de operación es obligatorio para pagos digitales");
        }

        InstitucionEducativaModel colegio = colegioRepository.findById(idColegio).get();
        UsuarioModel usuario = usuarioRepository.findById(idUsuario).get();

        VentaModel venta = new VentaModel();
        venta.setColegio(colegio);
        venta.setUsuario(usuario);
        venta.setFechaVenta(LocalDateTime.now());
        venta.setMontoTotal(BigDecimal.ZERO);
        venta.setEstadoVenta("Procesada");
        venta = ventaRepository.save(venta);

        List<?> items = (List<?>) datos.get("items");
        BigDecimal total = BigDecimal.ZERO;

        for (Object obj : items) {
            Map<?, ?> item = (Map<?, ?>) obj;
            Long idTexto = ((Number) item.get("idTexto")).longValue();
            int cantidad = ((Number) item.get("cantidad")).intValue();

            TextoEscolarModel texto = textoRepository.findById(idTexto).get();
            Optional<ConvenioPrecioModel> conv = convenioRepository.findByColegioIdColegioAndTextoIdTexto(idColegio, idTexto);
            BigDecimal precio = conv.isPresent() ? conv.get().getPrecioAcordado() : texto.getPrecioBase();

            if (idFeria != null && idFeria > 0) {
                InventarioFeriaModel invFeria = inventarioFeriaRepository
                        .findByFeriaIdFeriaAndTextoIdTexto(idFeria, idTexto)
                        .orElseThrow(() -> new RuntimeException("Sin stock en feria para " + texto.getTitulo()));
                if (invFeria.getStockActual() < cantidad) {
                    throw new RuntimeException("Stock insuficiente en feria para " + texto.getTitulo());
                }
                invFeria.setStockActual(invFeria.getStockActual() - cantidad);
                inventarioFeriaRepository.save(invFeria);
            } else {
                InventarioModel invCentral = inventarioRepository
                        .findByTextoIdTextoAndTipoAlmacen(idTexto, "CENTRAL")
                        .orElseThrow(() -> new RuntimeException("Sin stock central para " + texto.getTitulo()));
                if (invCentral.getStockActual() < cantidad) {
                    throw new RuntimeException("Stock insuficiente en almacén central para " + texto.getTitulo());
                }
                invCentral.setStockActual(invCentral.getStockActual() - cantidad);
                invCentral.setUltimaActualizacion(LocalDateTime.now());
                inventarioRepository.save(invCentral);
            }

            BigDecimal subtotal = precio.multiply(BigDecimal.valueOf(cantidad));
            total = total.add(subtotal);

            DetalleVentaModel det = new DetalleVentaModel();
            det.setVenta(venta);
            det.setTexto(texto);
            det.setCantidad(cantidad);
            det.setPrecioUnitario(precio);
            det.setSubtotal(subtotal);
            detalleRepository.save(det);
        }

        venta.setMontoTotal(total);
        ventaRepository.save(venta);

        PagoModel pago = new PagoModel();
        pago.setVenta(venta);
        pago.setMetodoPago(metodoPago);
        pago.setCodigoOperacion(codigoOperacion);
        pago.setMonto(total);
        pago.setEstadoPago(estadoPago);
        pagoRepository.save(pago);

        String tipoComp = datos.get("codigoTipoComprobante") != null
                ? String.valueOf(datos.get("codigoTipoComprobante")) : "03";
        Long idCliente = datos.get("idCliente") != null
                ? ((Number) datos.get("idCliente")).longValue() : 1L;
        comprobanteService.emitirDesdeVenta(venta.getIdVenta(), tipoComp, idCliente);
        
        return venta;
    }

    public Map<String, Object> obtenerResumenDashboard() {
        Map<String, Object> res = new HashMap<>();
        List<TextoEscolarModel> libros = textoRepository.findAll();
        List<InventarioModel> invCentral = inventarioRepository.findAll();
        List<InventarioFeriaModel> invFerias = inventarioFeriaRepository.findAll();
        List<VentaModel> ventas = ventaRepository.findAll();

        int stockCentral = 0;
        for (InventarioModel i : invCentral) {
            stockCentral += i.getStockActual();
        }
        int stockFerias = 0;
        for (InventarioFeriaModel f : invFerias) {
            stockFerias += f.getStockActual();
        }
        BigDecimal ingresos = BigDecimal.ZERO;
        Map<String, BigDecimal> porColegio = new HashMap<>();
        for (VentaModel v : ventas) {
            ingresos = ingresos.add(v.getMontoTotal());
            String nom = v.getColegio().getNombreColegio();
            porColegio.put(nom, porColegio.getOrDefault(nom, BigDecimal.ZERO).add(v.getMontoTotal()));
        }

        res.put("totalLibros", libros.size());
        res.put("stockCentral", stockCentral);
        res.put("stockFerias", stockFerias);
        res.put("totalVentas", ventas.size());
        res.put("ingresosTotales", ingresos);
        res.put("ventasPorColegio", porColegio);
        res.put("inventarioCentral", invCentral);
        return res;
    }
}