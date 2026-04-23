import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#E8F4F8',
    },

    // Cabecalho
    cabecalho: {
        backgroundColor: '#fff',
        paddingTop: 40,
        paddingBottom: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#D0E8F0',
    },
    cabImagem: {
        width: 80,
        height: 80,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    cabTitulo: {
        color: '#29B6D4',
        fontSize: 24,
        fontWeight: 'bold',
    },

    // Conteudo
    conteudo: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 30,
        paddingHorizontal: 20,
    },
    tituloConteudo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 16,
    },
    inputNome: {
        width: '100%',
        height: 45,
        borderWidth: 1.5,
        borderColor: '#B0BEC5',
        backgroundColor: '#fff',
        paddingHorizontal: 12,
        fontSize: 16,
        borderRadius: 6,
        marginBottom: 16,
    },
    textoConteudo: {
        alignSelf: 'flex-start',
        fontSize: 16,
        color: '#2C3E50',
        marginBottom: 6,
    },
    picker: {
        width: '100%',
        height: 50,
        backgroundColor: '#fff',
        borderWidth: 1.5,
        borderColor: '#B0BEC5',
        borderRadius: 6,
        marginBottom: 20,
    },
    botao: {
        backgroundColor: '#27AE60',
        paddingVertical: 12,
        paddingHorizontal: 60,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    textoResultado: {
        fontSize: 16,
        color: '#2C3E50',
        textAlign: 'center',
        paddingHorizontal: 10,
    },
});

export { estilos };
