import React from 'react';
import { View, Text, Image } from 'react-native';
import { estilos } from './styleSheet/estilos';

function Cabecalho() {
    return (
        <View style={estilos.cabecalho}>
            <Image
                source={require('../img/logo.png')}
                style={estilos.cabImagem}
            />
            <Text style={estilos.cabTitulo}>Componente Picker</Text>
        </View>
    );
}

export default Cabecalho;
