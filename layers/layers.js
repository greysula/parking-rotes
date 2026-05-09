var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_parkingstation_1 = new ol.format.GeoJSON();
var features_parkingstation_1 = format_parkingstation_1.readFeatures(json_parkingstation_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parkingstation_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingstation_1.addFeatures(features_parkingstation_1);
var lyr_parkingstation_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingstation_1, 
                style: style_parkingstation_1,
                popuplayertitle: 'parking station',
                interactive: true,
                title: '<img src="styles/legend/parkingstation_1.png" /> parking station'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_parkingstation_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_parkingstation_1];
lyr_parkingstation_1.set('fieldAliases', {'id': 'id', 'shp': 'shp', });
lyr_parkingstation_1.set('fieldImages', {'id': 'TextEdit', 'shp': 'TextEdit', });
lyr_parkingstation_1.set('fieldLabels', {'id': 'header label - visible with data', 'shp': 'header label - visible with data', });
lyr_parkingstation_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});