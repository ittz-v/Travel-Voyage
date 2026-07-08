"""
Business logic for Weather data.
Returns dynamic, deterministic weather forecasts based on destination.
"""

import random
from typing import Optional
from sqlalchemy.orm import Session


def get_weather(
    db: Session = None,
    destination: Optional[str] = None,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None
) -> dict:
    """Generate or retrieve weather data dynamically based on destination and dates."""
    dest = destination or "Goa, India"
    
    # Deterministic seed based on location name so it returns stable data per location
    seed_val = sum(ord(c) for c in dest)
    random.seed(seed_val)
    
    dest_lower = dest.lower()
    if "goa" in dest_lower or "bali" in dest_lower or "maldives" in dest_lower or "kerala" in dest_lower:
        base_temp = 29
        condition = "Sunny"
        humidity = 70
        wind = 10
        icon = "☀️"
    elif "ladakh" in dest_lower or "alps" in dest_lower or "switzerland" in dest_lower:
        base_temp = 12
        condition = "Snowy"
        humidity = 40
        wind = 15
        icon = "❄️"
    elif "paris" in dest_lower or "london" in dest_lower:
        base_temp = 18
        condition = "Cloudy"
        humidity = 60
        wind = 8
        icon = "☁️"
    else:
        base_temp = 24
        condition = "Partly Cloudy"
        humidity = 55
        wind = 12
        icon = "⛅"
        
    forecast = []
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    
    for i in range(5):
        day_temp = base_temp + random.randint(-3, 3)
        forecast.append({
            "day": days[i],
            "high": day_temp + 3,
            "low": day_temp - 3,
            "condition": condition,
            "icon": icon,
            "rain_probability": random.randint(10, 80),
            "humidity": random.randint(humidity - 10, humidity + 10),
            "wind_speed": random.randint(wind - 4, wind + 4),
        })
        
    return {
        "location": dest,
        "temperature": base_temp,
        "condition": condition,
        "humidity": humidity,
        "wind_speed": wind,
        "icon": icon,
        "rain_probability": random.randint(0, 45),
        "sunrise": "06:12 AM",
        "sunset": "06:45 PM",
        "uv_index": random.randint(1, 10),
        "forecast": forecast
    }
