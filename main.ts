basic.forever(function () {
    if (0 < Environment.octopus_BME280(Environment.BME280_state.BME280_humidity) || 0 > Environment.octopus_BME280(Environment.BME280_state.BME280_humidity) || (0 < Environment.ReadSoilHumidity(AnalogPin.P1) || 0 > Environment.ReadSoilHumidity(AnalogPin.P1))) {
        if (0 < Environment.octopus_BME280(Environment.BME280_state.BME280_humidity) || 0 > Environment.octopus_BME280(Environment.BME280_state.BME280_humidity)) {
            if (0 < Environment.octopus_BME280(Environment.BME280_state.BME280_humidity)) {
            	
            } else if (0 > Environment.octopus_BME280(Environment.BME280_state.BME280_humidity)) {
            	
            }
        } else if (0 < Environment.ReadSoilHumidity(AnalogPin.P1) || 0 > Environment.ReadSoilHumidity(AnalogPin.P1)) {
            if (0 < Environment.ReadSoilHumidity(AnalogPin.P1)) {
            	
            } else if (0 > Environment.ReadSoilHumidity(AnalogPin.P1)) {
            	
            }
        }
    }
})
