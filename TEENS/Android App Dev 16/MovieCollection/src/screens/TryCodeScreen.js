import React from 'react';
import { View, Text, Image, FlatList, ScrollView } from 'react-native';
import { userData } from '../data/TryCodeData';

const TryCodeScreen = () => {
    return (
        <ScrollView>
            <View style={{ flex: 1 }}>
                <FlatList
                    contentContainerStyle={{ padding: 8 }}
                    data={userData}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        return (
                            <View style={{
                                margin: 8,
                                backgroundColor: 'lavender',
                                borderWidth: 1
                            }}>
                                <Image
                                    source={{ uri: item.imageLink }} 
                                    style={{
                                    width: 100,
                                    height: 100
                                    }}
                                />

                                <Text>{item.name}</Text>
                            </View>
                        )
                    }}
                />
            </View>
        </ScrollView>
    )
};

const styles = StyleSheet.create({
    containerAnItem: {                  
        margin: 8,
        backgroundColor: 'lavender',
        borderWidth: 1
    }
});

export default TryCodeScreen;