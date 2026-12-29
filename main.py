def on_forever():
    if 0 < Environment.octopus_BME280(Environment.BME280_state.BME280_HUMIDITY) or 0 > Environment.octopus_BME280(Environment.BME280_state.BME280_HUMIDITY) or (0 < Environment.read_soil_humidity(AnalogPin.P1) or 0 > Environment.read_soil_humidity(AnalogPin.P1)):
        if 0 < Environment.octopus_BME280(Environment.BME280_state.BME280_HUMIDITY) or 0 > Environment.octopus_BME280(Environment.BME280_state.BME280_HUMIDITY):
            if 0 < Environment.octopus_BME280(Environment.BME280_state.BME280_HUMIDITY):
                pass
            elif 0 > Environment.octopus_BME280(Environment.BME280_state.BME280_HUMIDITY):
                pass
        elif 0 < Environment.read_soil_humidity(AnalogPin.P1) or 0 > Environment.read_soil_humidity(AnalogPin.P1):
            if 0 < Environment.read_soil_humidity(AnalogPin.P1):
                pass
            elif 0 > Environment.read_soil_humidity(AnalogPin.P1):
                pass
basic.forever(on_forever)
