// lib/geocoding.js

export async function getCoordinates(address) {
  try {
    const url = `${process.env.NOMINATIM_BASE_URL}/search?q=${encodeURIComponent(
      address
    )}&format=json&limit=1`;

    const res = await fetch(url, {
      headers: {
        // "User-Agent": USER_AGENT,
        "User-Agent": "FoodConnectApp/1.0 (k@gmail.com)", // zaroori hai
      },
    });

    const data = await res.json();

    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
    } else {
      return null;
    }
  } catch (error) {
    console.error("Geocoding error:", error);
    return null;
  }
}
