 window.onload = function() {
    var container = document.getElementById('map1');
    var options = {
        center: new kakao.maps.LatLng(36.4143194, 127.4124078),
        level: 2
    };

    var map = new kakao.maps.Map(container, options);
    
    var mapTypeControl = new kakao.maps.MapTypeControl();
    map.addControl(mapTypeControl, kakao.maps.ControlPosition.TOPRIGHT);

    var zoomControl = new kakao.maps.ZoomControl();
    map.addControl(zoomControl, kakao.maps.ControlPosition.RIGHT);

    const imageSrc = "./images/sub3/map_marker.png";
    const imageSize = new kakao.maps.Size(70, 50);

    const imageOption = {
        offset: new kakao.maps.Point(24, 60)
    };

    const markerImage = new kakao.maps.MarkerImage(
    imageSrc,
    imageSize,
    imageOption
    );
    
    var markerPosition  = new kakao.maps.LatLng(36.4143194, 127.4124078); 
    var marker = new kakao.maps.Marker({
        position: markerPosition,
        image: markerImage
    });

    marker.setMap(map);
    
    var overlay = new kakao.maps.CustomOverlay({
        map: map,
        position: marker.getPosition()       
    });
     
    //두번째 맵
     
    var container2 = document.getElementById('map2');
    var options2 = {
        center: new kakao.maps.LatLng(37.516098, 127.0369231),
        level: 2
    };

    var map2 = new kakao.maps.Map(container2, options2);
    
    var mapTypeControl2 = new kakao.maps.MapTypeControl();
    map2.addControl(mapTypeControl2, kakao.maps.ControlPosition.TOPRIGHT);

    var zoomControl2 = new kakao.maps.ZoomControl();
    map2.addControl(zoomControl2, kakao.maps.ControlPosition.RIGHT);
    
    var markerPosition2  = new kakao.maps.LatLng(37.516098, 127.0369231); 
    var marker2 = new kakao.maps.Marker({
        position: markerPosition2
    });

    marker2.setMap(map2);
    
    var overlay2 = new kakao.maps.CustomOverlay({
        map: map2,
        position: marker2.getPosition()       
    }); 
     
     
//     //세번째 맵
     
//      var container3 = document.getElementById('map3');
//    var options3 = {
//        center: new kakao.maps.LatLng(37.0114026, 127.488719),
//        level: 2
//    };

//    var map3 = new kakao.maps.Map(container3, options3);
   
//    var mapTypeControl3 = new kakao.maps.MapTypeControl();
//    map3.addControl(mapTypeControl3, kakao.maps.ControlPosition.TOPRIGHT);

//    var zoomControl3 = new kakao.maps.ZoomControl();
//    map3.addControl(zoomControl3, kakao.maps.ControlPosition.RIGHT);
   
//    var markerPosition3  = new kakao.maps.LatLng(37.0114026, 127.488719); 
//    var marker3 = new kakao.maps.Marker({
//        position: markerPosition3
//    });

//    marker3.setMap(map3);
   
//    var overlay3 = new kakao.maps.CustomOverlay({
//        map: map3,
//        position: marker3.getPosition()       
//    }); 
   
    //네번째 맵
     
//      var container4 = document.getElementById('mapSubs');
//    var options4 = {
//        center: new kakao.maps.LatLng(37.508461, 127.056251),
//        level: 2
//    };
//
//    var map4 = new kakao.maps.Map(container4, options4);
//    
//    var mapTypeControl4 = new kakao.maps.MapTypeControl();
//    map4.addControl(mapTypeControl4, kakao.maps.ControlPosition.TOPRIGHT);
//
//    var zoomControl4 = new kakao.maps.ZoomControl();
//    map4.addControl(zoomControl2, kakao.maps.ControlPosition.RIGHT);
//    
//    var markerPosition4  = new kakao.maps.LatLng(37.508461, 127.056251); 
//    var marker4 = new kakao.maps.Marker({
//        position: markerPosition2
//    });
//
//    marker4.setMap(map4);
//    
//    var overlay2 = new kakao.maps.CustomOverlay({
//        map: map4,
//        position: marker4.getPosition()       
//    }); 
//     
//  


}

 
 
 
 
