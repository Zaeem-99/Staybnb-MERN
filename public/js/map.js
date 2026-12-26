 mapboxgl.accessToken = mapToken;
 const map = new mapboxgl.Map({
            accessToken: mapToken,
            container: 'map',
            // Choose from Mapbox's core styles, or make your own style with Mapbox Studio
            style: 'mapbox://styles/mapbox/standard',
            center: coordinates, // starting position [lng, lat]
            zoom: 13
        });
        console.log("Coordinates:", coordinates); // Log the coordinates to verify they're being passed correctly
        // Add the control to the map.
        map.addControl(
            new MapboxGeocoder({
                accessToken: mapToken,
                useBrowserFocus: true,
                mapboxgl: mapboxgl
            })
        );
const popup = new mapboxgl.Popup({ offset: 25 }).setText(
        'exact location will be shared after booking'
    );

    // create DOM element for the marker
    const el = document.createElement('div');
    el.id = 'marker';

        // create a marker at a coordinate
const marker = new mapboxgl.Marker()
  .setLngLat(coordinates)
  .setPopup(popup) // sets a popup on this marker
  .addTo(map);