import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native'
import React, { useEffect } from 'react'
import Shared from './../../shared/Shared'
import { useUser } from '../../hooks/useUser'
import { useState } from 'react'



export default function addcart() {



    const user = useUser();
    const [cartList, setCartList] = useState();
    useEffect(() => {
        user && GetCartList();
    }, [])
    const GetCartList = async () => {
        const result = await Shared.GetCartList(user);
        console.log(result);
        setCartList(result?.Cart ? result?.Cart : [])
    }

    return (
        <Pressable>
            <View style={styles?.bottomContainer}>
                <TouchableOpacity style={styles.cartBtn}>
                    <Text style={{
                        textAlign: 'center',
                        fontFamily: 'Gilroy-SemiBold',
                        fontSize: 20,
                        fontColor: '#ffffff'
                    }}
                    >Add To Cart</Text>
                </TouchableOpacity>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    cartBtn: {
        padding: 15,
        backgroundColor: '#53B175'
    },
    bottomContainer: {
        position: 'absolute',
        width: '100%',
        height: 50,
        bottom: 0
    }
})