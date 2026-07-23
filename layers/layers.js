var wms_layers = [];


        var lyr_GOOGLEMAPSHYBRID_0 = new ol.layer.Tile({
            'title': 'GOOGLE MAPS HYBRID',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_BidangtanahbelumadahakJoin2_1 = new ol.format.GeoJSON();
var features_BidangtanahbelumadahakJoin2_1 = format_BidangtanahbelumadahakJoin2_1.readFeatures(json_BidangtanahbelumadahakJoin2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BidangtanahbelumadahakJoin2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BidangtanahbelumadahakJoin2_1.addFeatures(features_BidangtanahbelumadahakJoin2_1);
var lyr_BidangtanahbelumadahakJoin2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BidangtanahbelumadahakJoin2_1, 
                style: style_BidangtanahbelumadahakJoin2_1,
                popuplayertitle: 'Bidang tanah belum ada hak Join 2',
                interactive: true,
                title: '<img src="styles/legend/BidangtanahbelumadahakJoin2_1.png" /> Bidang tanah belum ada hak Join 2'
            });

lyr_GOOGLEMAPSHYBRID_0.setVisible(true);lyr_BidangtanahbelumadahakJoin2_1.setVisible(true);
var layersList = [lyr_GOOGLEMAPSHYBRID_0,lyr_BidangtanahbelumadahakJoin2_1];
lyr_BidangtanahbelumadahakJoin2_1.set('fieldAliases', {'KELURAHAN': 'KELURAHAN', 'TIPEHAK': 'TIPEHAK', 'NIB': 'NIB', 'LUASTERTUL': 'LUASTERTUL', 'PENGGUNAAN': 'PENGGUNAAN', 'METODUKUR': 'METODUKUR', 'BLOK': 'BLOK', 'NAMA': 'NAMA', });
lyr_BidangtanahbelumadahakJoin2_1.set('fieldImages', {'KELURAHAN': 'TextEdit', 'TIPEHAK': 'TextEdit', 'NIB': 'TextEdit', 'LUASTERTUL': 'TextEdit', 'PENGGUNAAN': 'TextEdit', 'METODUKUR': 'TextEdit', 'BLOK': 'TextEdit', 'NAMA': 'TextEdit', });
lyr_BidangtanahbelumadahakJoin2_1.set('fieldLabels', {'KELURAHAN': 'inline label - visible with data', 'TIPEHAK': 'inline label - visible with data', 'NIB': 'inline label - visible with data', 'LUASTERTUL': 'inline label - visible with data', 'PENGGUNAAN': 'inline label - visible with data', 'METODUKUR': 'inline label - visible with data', 'BLOK': 'inline label - visible with data', 'NAMA': 'inline label - visible with data', });
lyr_BidangtanahbelumadahakJoin2_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});