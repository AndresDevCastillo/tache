---
publishDate: 2026-12-24T00:00:00Z
title: 'Control de inventario: ¿Excel, un programa comercial o un sistema a medida?'
excerpt: 'Excel basta mientras una sola persona registre los movimientos en un solo punto. Aquí tienes criterios, una prueba de conteo y un cálculo de ejemplo para decidir cuándo pasar a un programa comercial o a un sistema a medida.'
category: Software
tags:
  - inventario
  - software a medida
  - Montería
  - gestión empresarial
author: Tache Technology
metadata:
  title: 'Control de inventario: ¿Excel o sistema?'
  description: 'Cuándo te basta Excel, cuándo pagar un programa de inventario y cuándo hacer un sistema a medida. Criterios y ejemplo de cálculo para tu negocio.'
---

Excel te basta si una sola persona registra los movimientos, tienes un solo punto de venta y el conteo físico coincide con la hoja. Si varias personas venden al tiempo o manejas más de una bodega, prueba primero un programa comercial de inventario. El sistema a medida se justifica cuando ningún programa se ajusta a tu forma de trabajar y ese desajuste ya te cuesta dinero cada mes.

Antes de elegir, conviene saber qué tan mal está el inventario y por qué.

## Primero mide: la prueba de los 20 productos

No necesitas cerrar el negocio para contar todo. Haz esta prueba en una mañana:

1. Elige 20 productos: 10 de los que más se venden y 10 al azar.
2. Anota la cantidad que dice tu hoja o tu programa.
3. Cuenta lo que hay de verdad en el estante y en la bodega.
4. Marca los productos en los que los dos números no coinciden.
5. Busca la causa de cada diferencia: venta sin registrar, compra sin ingresar, daño, devolución, pérdida o error al escribir.

El paso 5 es el más importante. Si casi todas las diferencias vienen de ventas que nadie anotó, cambiar de herramienta no lo arregla por sí solo: primero hay que definir quién registra y en qué momento.

Repite la prueba a las dos semanas con otros 20 productos. Dos mediciones dicen mucho más que una.

## ¿Cuándo te basta con Excel?

Una hoja de cálculo funciona bien si se cumple todo esto:

- Una persona es responsable de actualizarla.
- Vendes desde un solo punto.
- Los movimientos se registran el mismo día.
- No necesitas controlar lotes, vencimientos ni números de serie.
- La prueba de los 20 productos sale bien o casi bien.

Para que aguante, organízala en tres pestañas: **productos** (código, nombre, unidad, costo y cantidad mínima), **movimientos** (fecha, código, entrada o salida, cantidad, motivo y responsable) y **existencias**, calculada con fórmulas a partir de los movimientos.

Un error frecuente es borrar la cantidad anterior y escribir la nueva encima. Así pierdes el historial y ya no puedes saber qué pasó con lo que falta.

## ¿Cuándo conviene un programa comercial?

Si compras, vendes y repones de la forma habitual, es probable que ya exista un programa para tu caso. Suele ser la mejor opción para una tienda, una papelería, una ferretería pequeña o un almacén de ropa con uno o dos puntos.

Antes de pagar, pide una prueba y revisa esto con tus propios productos:

- ¿Descuenta el inventario al registrar la venta, sin un segundo paso?
- ¿Qué pasa si se va el internet en plena venta?
- ¿Maneja tus unidades? Por ejemplo, comprar por caja y vender por unidad, o comprar por rollo y vender por metro.
- ¿Permite varios usuarios con permisos distintos?
- ¿Muestra quién hizo cada ajuste y cuándo?
- ¿Puedes exportar todos tus datos si decides cambiarte?
- ¿Cuánto pagarías al año con todos los usuarios y puntos que necesitas?

## ¿Cuándo se justifica un sistema de inventario a medida?

Vale la pena evaluarlo si ya probaste un programa comercial, o lo revisaste a fondo, y ocurre algo de esto:

- **Tu operación tiene reglas propias.** Por ejemplo, un almacén agropecuario que fracciona bultos, despacha a fincas y cobra después de la entrega.
- **Mueves mercancía entre varias sedes.** Por ejemplo, una bodega en Montería que surte puntos en otros municipios y necesita saber qué salió, qué llegó y qué sigue en camino.
- **El inventario depende de otro proceso.** Órdenes de taller, producción, rutas de entrega o pedidos que entran por WhatsApp.
- **Tu equipo lleva hojas paralelas.** Si pagas un programa y aun así todos usan Excel para lo que falta, el programa no cubre tu proceso.

Hay un punto intermedio. Si tu programa funciona bien pero no se comunica con tu tienda en línea o con tus pedidos, quizás baste con [automatizar esa conexión](/servicios/automatizacion-de-procesos) en lugar de reemplazarlo todo.

## Ejemplo de cálculo: ¿se paga solo?

Los números siguientes son inventados para mostrar el método. Cámbialos por los tuyos.

| Costo mensual del desorden | Ejemplo |
| --- | --- |
| Tiempo contando y corrigiendo: 5 horas por semana × 4 semanas × $12.000 | $240.000 |
| Ventas perdidas y faltantes | $300.000 |
| **Total al mes** | **$540.000** |

Ningún sistema elimina todas las pérdidas. Si supones que las reduce a la mitad, el ahorro sería de $270.000 al mes. Con un desarrollo de $10.000.000, tardarías unos 37 meses en recuperar la inversión, sin contar mantenimiento. En ese caso, **no conviene un sistema a medida**: empieza por un programa comercial.

Si el desorden costara cuatro veces más, $2.160.000 al mes, y también lo redujeras a la mitad, el mismo desarrollo se recuperaría en poco más de nueve meses. Ahí ya merece una conversación seria.

Como referencia, una aplicación web a medida en Colombia suele costar entre $5.000.000 y más de $20.000.000 COP, según los módulos, los usuarios y las integraciones.

## ¿Y la facturación electrónica?

Inventario y facturación se cruzan en cada venta, así que decide los dos temas juntos. La DIAN describe [tres formas de facturar electrónicamente](https://micrositios.dian.gov.co/sistema-de-facturacion-electronica/como-puedes-facturar-electronicamente/): su servicio gratuito, un software desarrollado por la propia empresa o un proveedor tecnológico habilitado.

Un sistema de inventario a medida no te obliga a desarrollar también la facturación. Puedes seguir con tu proveedor actual y conectar los dos sistemas, siempre que ese proveedor ofrezca una API. Pregúntaselo antes de contratar cualquier desarrollo, y confirma con tu contador qué obligaciones aplican a tu negocio.

## Qué preparar antes de cambiar de herramienta

Sea cual sea tu elección, el cambio sale mejor si llegas con esto listo:

- Una lista de productos sin repetidos y con un código único para cada uno.
- Un conteo físico completo, con fecha, que será el saldo inicial.
- La cantidad mínima de los productos que no te pueden faltar.
- Una persona responsable de los ajustes.
- Una regla sencilla: nada entra ni sale sin registro.

Empieza con una categoría o una sede, corrige lo que falle y luego pasa el resto. Pasar datos desordenados a un sistema nuevo solo cambia el desorden de lugar.

## ¿Qué opción elegir?

- **Un punto, un responsable y conteos que cuadran:** quédate en Excel.
- **Varios vendedores y un proceso habitual:** usa un programa comercial.
- **Reglas propias, varias sedes o hojas paralelas, con un costo mensual alto:** evalúa un [sistema a medida](/servicios/software-a-medida).

Si aún tienes dudas, lee también [cuándo tu empresa necesita software a medida y cuándo no](/blog/cuando-tu-empresa-necesita-software-a-medida).

En Tache Technology desarrollamos sistemas de inventario desde Montería para empresas de Córdoba y de toda Colombia. Haz la prueba de los 20 productos y cuéntanos qué encontraste: la primera conversación es gratis, y si te basta con un programa comercial, te lo diremos.

**[Cuéntanos cómo manejas tu inventario →](/contacto)**
