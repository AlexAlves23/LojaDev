import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Product } from '../types/Product';

interface Props {
  product: Product;
}

export const ItemCard: React.FC<Props> = ({ product }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text>{product.category}</Text>

        <Text>R$ {product.price.toFixed(2)}</Text>

        <Text style={{ color: product.inStock ? 'green' : 'red' }}>
          {product.inStock ? 'Em estoque' : 'Indisponível'}
        </Text>

        <Text> {product.rating}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 10,
    margin: 10,
    backgroundColor: '#fff'
  },
  image: {
    width: 80,
    height: 80
  },
  info: {
    marginLeft: 10
  },
  name: {
    fontWeight: 'bold'
  }
});