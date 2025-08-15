var wms_layers = [];


        var lyr_ESRIWorldTopo_0 = new ol.layer.Tile({
            'title': 'ESRI World Topo',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_DifficultyIndices_1 = new ol.format.GeoJSON();
var features_DifficultyIndices_1 = format_DifficultyIndices_1.readFeatures(json_DifficultyIndices_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DifficultyIndices_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DifficultyIndices_1.addFeatures(features_DifficultyIndices_1);
var lyr_DifficultyIndices_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DifficultyIndices_1, 
                style: style_DifficultyIndices_1,
                popuplayertitle: 'Difficulty Indices',
                interactive: true,
    title: 'Difficulty Indices<br />\
    <img src="styles/legend/DifficultyIndices_1_0.png" /> 1 - 1.5<br />\
    <img src="styles/legend/DifficultyIndices_1_1.png" /> 1.5 - 2<br />\
    <img src="styles/legend/DifficultyIndices_1_2.png" /> 2 - 2.5<br />\
    <img src="styles/legend/DifficultyIndices_1_3.png" /> 2.5 - 3<br />\
    <img src="styles/legend/DifficultyIndices_1_4.png" /> 3 - 4<br />' });

lyr_ESRIWorldTopo_0.setVisible(true);lyr_DifficultyIndices_1.setVisible(true);
var layersList = [lyr_ESRIWorldTopo_0,lyr_DifficultyIndices_1];
lyr_DifficultyIndices_1.set('fieldAliases', {'id': 'id', 'elevation': 'elevation', 'name': 'name', 'comment': 'comment', 'descriptio': 'descriptio', 'url': 'url', 'url_name': 'url_name', 'symbol': 'symbol', 'source': 'source', 'type': 'type', 'capture_ti': 'capture_ti', 'feature_ty': 'feature_ty', 'file_name': 'file_name', 'WM Trail Ratings - 0813_Trail Name': 'Trail Name', 'WM Trail Ratings - 0813_EC Index': 'Elevation Change Index', 'WM Trail Ratings - 0813_Terrain Index': 'Terrain Index', 'WM Trail Ratings - 0813_SC Index': 'Stream Crossing Index', 'WM Trail Ratings - 0813_Difficulty Rating': 'Overall Difficulty Rating', 'WM Trail Ratings - 0813_Difficulty Notes': 'Additional Notes', });
lyr_DifficultyIndices_1.set('fieldImages', {'id': 'TextEdit', 'elevation': 'TextEdit', 'name': 'TextEdit', 'comment': 'TextEdit', 'descriptio': 'TextEdit', 'url': 'TextEdit', 'url_name': 'TextEdit', 'symbol': 'TextEdit', 'source': 'TextEdit', 'type': 'TextEdit', 'capture_ti': 'TextEdit', 'feature_ty': 'TextEdit', 'file_name': 'TextEdit', 'WM Trail Ratings - 0813_Trail Name': 'TextEdit', 'WM Trail Ratings - 0813_EC Index': 'Range', 'WM Trail Ratings - 0813_Terrain Index': 'Range', 'WM Trail Ratings - 0813_SC Index': 'Range', 'WM Trail Ratings - 0813_Difficulty Rating': 'TextEdit', 'WM Trail Ratings - 0813_Difficulty Notes': 'TextEdit', });
lyr_DifficultyIndices_1.set('fieldLabels', {'id': 'hidden field', 'elevation': 'hidden field', 'name': 'hidden field', 'comment': 'hidden field', 'descriptio': 'hidden field', 'url': 'hidden field', 'url_name': 'hidden field', 'symbol': 'hidden field', 'source': 'hidden field', 'type': 'hidden field', 'capture_ti': 'hidden field', 'feature_ty': 'hidden field', 'file_name': 'hidden field', 'WM Trail Ratings - 0813_Trail Name': 'inline label - always visible', 'WM Trail Ratings - 0813_EC Index': 'inline label - always visible', 'WM Trail Ratings - 0813_Terrain Index': 'inline label - always visible', 'WM Trail Ratings - 0813_SC Index': 'inline label - always visible', 'WM Trail Ratings - 0813_Difficulty Rating': 'inline label - always visible', 'WM Trail Ratings - 0813_Difficulty Notes': 'inline label - visible with data', });
lyr_DifficultyIndices_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});