import React, {useState} from 'react'
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ActivityIndicator} from 'react-native'
import {useAuth} from '../../context/AuthContext'
import {Link} from 'expo-router'
import { register } from 'react-native/types_generated/Libraries/Renderer/shims/ReactNativeViewConfigRegistry'

export default function LoginScreen() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const {signIn} = useAuth()
}

const handleLogin = async () => {
    if(!email || !password) {
        Alert.alert('Error', 'Preencha todos os campos')
        return
    }

    setLoading(true);
    try {
        const result = await signIn(email, password)
    } catch (error) {
        Alert.alert('Error', 'Falha ao fazer login. Verifique suas credenciais.')
    } finally {
        setLoading(false);
    }

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View style={styles.content}>
                <Text style={styles.emoji}>🔐</Text>
                <Text style={styles.title}>Bem-vindo!</Text>
                <Text style={styles.subtitle}>Faça login novamente para continuar</Text>

                <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" editable={!loading}/>

                <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry editable={!loading} autoCapitalize='none'/>

                <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleLogin} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff"/> : <Text style={styles.buttonText}>Entrar</Text>}
                </TouchableOpacity>

                <View style={styles.registerContainer}>
                    <Text style={styles.registerText}>Não tem conta?</Text>
                    <Link href="/(auth)/register">
                        <TouchableOpacity disabled={loading}>
                            <Text style={styles.registerLink}>Registre-se</Text>
                        </TouchableOpacity>
                    </Link>
                </View>

                <Text style={styles.infoText}>
                    💡 Dica: Se não tiver conta, crie uma nova!
                </Text>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    emoji: {
        fontSize: 60,
        textAlign: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 15,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    button: {
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
        minHeight: 50,
        justifyContent: 'center',
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    registerText: {
        color: '#666',
        fontSize: 16,
    },
    registerLink: {
        color: '#007bff',
        fontSize: 16,
        marginLeft: 5,
    },
    infoText: {
        textAlign: 'center',
        color: '#999',
        marginTop: 30,
        fontStyle: 'italic',
        fontSize: 14,
        paddingHorizontal: 20,
    }
})