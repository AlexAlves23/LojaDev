import React, { useState } from 'react';
import { FlatList, View, Text } from 'react-native';
import { products } from '../data/products';
import { ItemCard } from '../components/ItemCard';
import { Product } from '../types/Product';

export default function HomeScreen() {
  const [data, setData] = useState<Product[]>(products);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setData([...products]);
      setRefreshing(false);
    }, 1500);
  };

  const renderItem = ({ item }: { item: Product }) => (
    <ItemCard product={item} />
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}

      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}

      ListHeaderComponent={() => (
        <Text style={{ fontSize: 24, textAlign: 'center' }}>
          Loja Dev
        </Text>
      )}

      ListEmptyComponent={() => (
        <Text style={{ textAlign: 'center' }}>
          Nenhum produto encontrado
        </Text>
      )}

      refreshing={refreshing}
      onRefresh={handleRefresh}
    />
  );
}