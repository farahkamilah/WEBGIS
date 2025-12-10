var wms_layers = [];


        var lyr_DarkMatter_0 = new ol.layer.Tile({
            'title': 'Dark Matter',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
            })
        });
var format_ADM_Padang_1 = new ol.format.GeoJSON();
var features_ADM_Padang_1 = format_ADM_Padang_1.readFeatures(json_ADM_Padang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADM_Padang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADM_Padang_1.addFeatures(features_ADM_Padang_1);
var lyr_ADM_Padang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADM_Padang_1, 
                style: style_ADM_Padang_1,
                popuplayertitle: 'ADM_Padang',
                interactive: false,
                title: '<img src="styles/legend/ADM_Padang_1.png" /> ADM_Padang'
            });
var format_Keterjangkauan_2 = new ol.format.GeoJSON();
var features_Keterjangkauan_2 = format_Keterjangkauan_2.readFeatures(json_Keterjangkauan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Keterjangkauan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Keterjangkauan_2.addFeatures(features_Keterjangkauan_2);
var lyr_Keterjangkauan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Keterjangkauan_2, 
                style: style_Keterjangkauan_2,
                popuplayertitle: 'Keterjangkauan',
                interactive: true,
    title: 'Keterjangkauan<br />\
    <img src="styles/legend/Keterjangkauan_2_0.png" /> Cukup dekat<br />\
    <img src="styles/legend/Keterjangkauan_2_1.png" /> Masih terjangkau<br />\
    <img src="styles/legend/Keterjangkauan_2_2.png" /> Sangat dekat<br />\
    <img src="styles/legend/Keterjangkauan_2_3.png" /> Tidak terlayani<br />' });
var format_BUFFER_3 = new ol.format.GeoJSON();
var features_BUFFER_3 = format_BUFFER_3.readFeatures(json_BUFFER_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BUFFER_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BUFFER_3.addFeatures(features_BUFFER_3);
var lyr_BUFFER_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BUFFER_3, 
                style: style_BUFFER_3,
                popuplayertitle: 'BUFFER',
                interactive: true,
    title: 'BUFFER<br />\
    <img src="styles/legend/BUFFER_3_0.png" /> 100.00000000000<br />\
    <img src="styles/legend/BUFFER_3_1.png" /> 250.00000000000<br />\
    <img src="styles/legend/BUFFER_3_2.png" /> 500.00000000000<br />' });
var format_TPSEstimasi_Populasi_4 = new ol.format.GeoJSON();
var features_TPSEstimasi_Populasi_4 = format_TPSEstimasi_Populasi_4.readFeatures(json_TPSEstimasi_Populasi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPSEstimasi_Populasi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPSEstimasi_Populasi_4.addFeatures(features_TPSEstimasi_Populasi_4);
var lyr_TPSEstimasi_Populasi_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPSEstimasi_Populasi_4, 
                style: style_TPSEstimasi_Populasi_4,
                popuplayertitle: 'TPS-Estimasi_Populasi',
                interactive: false,
                title: '<img src="styles/legend/TPSEstimasi_Populasi_4.png" /> TPS-Estimasi_Populasi'
            });
var format_TPSJenis_5 = new ol.format.GeoJSON();
var features_TPSJenis_5 = format_TPSJenis_5.readFeatures(json_TPSJenis_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPSJenis_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPSJenis_5.addFeatures(features_TPSJenis_5);
var lyr_TPSJenis_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPSJenis_5, 
                style: style_TPSJenis_5,
                popuplayertitle: 'TPS-Jenis',
                interactive: true,
    title: 'TPS-Jenis<br />\
    <img src="styles/legend/TPSJenis_5_0.png" /> PEMUKIMAN MASYARAKAT<br />\
    <img src="styles/legend/TPSJenis_5_1.png" /> TERSEDIA JAM 16:00 - 05:00 WIB<br />\
    <img src="styles/legend/TPSJenis_5_2.png" /> WAJIB RETRIBUSI<br />' });
var format_Jalant_6 = new ol.format.GeoJSON();
var features_Jalant_6 = format_Jalant_6.readFeatures(json_Jalant_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalant_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalant_6.addFeatures(features_Jalant_6);
var lyr_Jalant_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalant_6, 
                style: style_Jalant_6,
                popuplayertitle: 'Jalant',
                interactive: false,
    title: 'Jalant<br />\
    <img src="styles/legend/Jalant_6_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/Jalant_6_1.png" /> Jalan Lain<br />\
    <img src="styles/legend/Jalant_6_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/Jalant_6_3.png" /> Jalan Setapak<br />' });

lyr_DarkMatter_0.setVisible(true);lyr_ADM_Padang_1.setVisible(true);lyr_Keterjangkauan_2.setVisible(true);lyr_BUFFER_3.setVisible(true);lyr_TPSEstimasi_Populasi_4.setVisible(true);lyr_TPSJenis_5.setVisible(true);lyr_Jalant_6.setVisible(true);
var layersList = [lyr_DarkMatter_0,lyr_ADM_Padang_1,lyr_Keterjangkauan_2,lyr_BUFFER_3,lyr_TPSEstimasi_Populasi_4,lyr_TPSJenis_5,lyr_Jalant_6];
lyr_ADM_Padang_1.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', });
lyr_Keterjangkauan_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', 'Name': 'Name', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'BUFF_DIST', 'ORIG_FID': 'ORIG_FID', 'Shape_Area': 'Shape_Area', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Ar_1': 'Shape_Ar_1', 'Aksesibili': 'Aksesibilitas', });
lyr_BUFFER_3.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'Name': 'Nama TPS', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'Lattitude', 'LONGITUDE': 'Longitude', 'KECAMATAN': 'Kecematan', 'NO': 'NO', 'TITIK_PENE': 'Titik Penempatan Kontainer', 'JUMLAH_KON': 'Jumlah Kontainer', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'Status', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'Jarak Keterjangkauan', 'ORIG_FID': 'ORIG_FID', 'Shape_Leng': 'Shape_Leng', 'OBJECTID_2': 'OBJECTID_2', 'OBJECTID_3': 'OBJECTID_3', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Le_1': 'SHAPE_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'Luas': 'Luas', 'Estimasi': 'Total Estimasi Populasi yang Terlayani', 'Shape_Le_3': 'Shape_Le_3', 'Shape_Area': 'Shape_Area', 'Shape_Le_4': 'Shape_Le_4', 'Shape_Ar_1': 'Shape_Ar_1', });
lyr_TPSEstimasi_Populasi_4.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'descriptio': 'descriptio', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'TITIK_PE_1': 'TITIK_PE_1', 'OBJECTID_2': 'OBJECTID_2', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', });
lyr_TPSJenis_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Nama TPS', 'descriptio': 'descriptio', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'Jenis Kontainer', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'TITIK_PE_1': 'TITIK_PE_1', });
lyr_Jalant_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_ADM_Padang_1.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Keterjangkauan_2.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Leng': 'Hidden', 'Shape_Le_1': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'Hidden', 'Name': 'Hidden', 'descriptio': 'Hidden', 'F12': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'NO': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'Hidden', 'STATUS': 'Hidden', 'gx_media_l': 'Hidden', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'BUFF_DIST': 'Hidden', 'ORIG_FID': 'Hidden', 'Shape_Area': 'Hidden', 'Shape_Le_2': 'Hidden', 'Shape_Ar_1': 'Hidden', 'Aksesibili': 'TextEdit', });
lyr_BUFFER_3.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'Name': 'TextEdit', 'descriptio': 'Hidden', 'F12': 'Hidden', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'NO': 'Hidden', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'Hidden', 'STATUS': 'TextEdit', 'gx_media_l': 'Hidden', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'BUFF_DIST': 'TextEdit', 'ORIG_FID': 'Hidden', 'Shape_Leng': 'Hidden', 'OBJECTID_2': 'Hidden', 'OBJECTID_3': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Le_1': 'Hidden', 'Shape_Le_2': 'Hidden', 'Luas': 'Hidden', 'Estimasi': 'TextEdit', 'Shape_Le_3': 'Hidden', 'Shape_Area': 'Hidden', 'Shape_Le_4': 'Hidden', 'Shape_Ar_1': 'Hidden', });
lyr_TPSEstimasi_Populasi_4.set('fieldImages', {'OBJECTID_1': '', 'Join_Count': '', 'TARGET_FID': '', 'OBJECTID': '', 'Name': '', 'descriptio': '', 'LATTITUDE': '', 'LONGITUDE': '', 'KECAMATAN': '', 'TITIK_PENE': '', 'JUMLAH_KON': '', 'KETERANGAN': '', 'STATUS': '', 'gx_media_l': '', 'TITIK_PE_1': '', 'OBJECTID_2': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'SHAPE_Leng': '', 'Shape_Le_1': '', 'Luas': '', 'Total_Est': '', });
lyr_TPSJenis_5.set('fieldImages', {'OBJECTID': 'Hidden', 'Name': 'TextEdit', 'descriptio': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'TextEdit', 'STATUS': 'Hidden', 'gx_media_l': 'Hidden', 'TITIK_PE_1': 'Hidden', });
lyr_Jalant_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_ADM_Padang_1.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', 'Shape_Area': 'no label', });
lyr_Keterjangkauan_2.set('fieldLabels', {'Aksesibili': 'inline label - always visible', });
lyr_BUFFER_3.set('fieldLabels', {'Name': 'inline label - always visible', 'LATTITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'TITIK_PENE': 'inline label - always visible', 'JUMLAH_KON': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'BUFF_DIST': 'inline label - always visible', 'Estimasi': 'inline label - always visible', });
lyr_TPSEstimasi_Populasi_4.set('fieldLabels', {'OBJECTID_1': 'no label', 'Join_Count': 'no label', 'TARGET_FID': 'no label', 'OBJECTID': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'LATTITUDE': 'no label', 'LONGITUDE': 'no label', 'KECAMATAN': 'no label', 'TITIK_PENE': 'no label', 'JUMLAH_KON': 'no label', 'KETERANGAN': 'no label', 'STATUS': 'no label', 'gx_media_l': 'no label', 'TITIK_PE_1': 'no label', 'OBJECTID_2': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Luas': 'no label', 'Total_Est': 'no label', });
lyr_TPSJenis_5.set('fieldLabels', {'Name': 'inline label - always visible', 'KETERANGAN': 'inline label - visible with data', });
lyr_Jalant_6.set('fieldLabels', {'OBJECTID': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_Jalant_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});