# Atlas cartográfico

Datos geográficos de Natural Earth, escala 1:110m, dominio público.
Fuente: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson
Licencia: https://www.naturalearthdata.com/about/terms-of-use/

atlas.json conserva anillos de países y una muestra de puntos terrestres de 2 grados. Coordenadas redondeadas a dos decimales, para esta representación de escala mundial. La portada la dibuja en plate carrée con el sur arriba; no es una herramienta de medición territorial.

atlas.svg es la vista estática derivada de los mismos datos. Se conserva como alternativa sin JavaScript o si falla la carga del atlas interactivo. Canvas y los datos se sirven desde este sitio, sin servicios ni tokens externos.

detail.json contiene Sudamérica a partir de Natural Earth 1:10m (ne_10m_admin_0_countries), dominio público, simplificada con Douglas-Peucker (Chile 0,008°, países vecinos 0,025°) y coordenadas a tres decimales. La portada usa su contorno de Chile en la franja que acompaña la cita; si no carga, la franja se dibuja con atlas.json.
