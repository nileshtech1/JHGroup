import React, {useState, useMemo} from 'react';
import {FlashList} from '@shopify/flash-list';
import {
  View,
  Text,
  Image, 
  TouchableOpacity,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Header from '../../../ReusableComponent/Header';
import Colors from '../../../Assets/Style/Color';
import SearchBar from '../../../ReusableComponent/SearchBar';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import {useDispatch, useSelector} from 'react-redux';
import ProductStockStyle from '../../../utils/Stylesheet/ProductStockStyle';
import {stock_image_path} from '../../../Redux/NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {SendOrderApi} from '../../../Redux/API/SendOrderApi';
import ConfirmationAlert from '../../../ReusableComponent/ConfirmationAlert';
import {GetStockApi} from '../../../Redux/API/GetStockApi';
const successAnimation = require('../../../Assets/Images/LottieAnimation/loginsuccessful.json'); // Adjust the path as needed

const ProductStock = ({route}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [isModalToastVisible, setIsModalToastVisible] = useState(false);

  const {StockData} = useSelector(state => state.StockList);
  const {SendOrderLoading} = useSelector(state => state.SendOrder);
  const dispatch = useDispatch();
  const {category} = route.params;
  const {LoginData} = useSelector(state => state.Login);

  const handleSearch = query => {
    setSearchQuery(query);
  };
  const handleClear = () => {
    setSearchQuery('');
  };
  const onPressOk = () => {
    setCart([]);
    setCartModalVisible(false);
    setIsModalToastVisible(false);
  };
  const filteredStock = useMemo(() => {
    return StockData?.Stock?.filter(
      item =>
        item.stock_type.toLowerCase() === category.toLowerCase() &&
        (item.stock_sub_category
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
          item.price.includes(searchQuery)),
    );
  }, [StockData, category, searchQuery]);

  const openModal = product => {
    setSelectedProduct(product);
    setQuantity(1);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedProduct(null);
  };

  const increaseQuantity = () => {
    if (quantity < selectedProduct.quantity) {
      setQuantity(prev => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const addToCart = () => {
    if (selectedProduct.quantity === '0') {
      Alert.alert('Out of stock', 'This product is out of stock.');
      return;
    }
    const newProduct = {...selectedProduct, quantity};
    setCart(prevCart => [...prevCart, newProduct]);
    closeModal();
  };

  const totalAmount = cart
    .reduce((acc, item) => {
      const itemPrice = parseFloat(item.price.replace('$', '').trim());
      return acc + itemPrice * item.quantity;
    }, 0)
    .toFixed(2);

  const totalQuantity = cart.length;
  const stockCountLabel = `${filteredStock?.length || 0} Items`;

  const renderProductItem = ({item}) => (
    <View style={ProductStockStyle.productCard}>
      <Image
        source={{uri: stock_image_path + item.stock_image}}
        style={ProductStockStyle.productImage}
      />
      <View style={ProductStockStyle.productDetails}>
        <Text style={ProductStockStyle.productName} numberOfLines={2}>
          {item.stock_sub_category}
        </Text>
        <View style={ProductStockStyle.productMetaRow}>
          <View style={ProductStockStyle.productMetaPill}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="currency-usd"
              size={13}
              color={Colors.Neon_Blue_Theme_Color}
            />
            <Text style={ProductStockStyle.productPrice}>${item.price}</Text>
          </View>
          <View style={ProductStockStyle.productMetaPillMuted}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="package-variant-closed"
              size={12}
              color="#cbd5e1"
            />
            <Text style={ProductStockStyle.productQuantity}>
              Pack {item.packet_quantity}
            </Text>
          </View>
        </View>
      </View>
      <View style={ProductStockStyle.productActionArea}>
        <Text
          style={
            Number(item.quantity) === 0
              ? ProductStockStyle.productOutQuantity
              : ProductStockStyle.productInStock
          }>
          {Number(item.quantity) === 0 ? 'Out' : `Stock ${item.quantity}`}
        </Text>
        <TouchableOpacity
          style={ProductStockStyle.productCheckboxContainer}
          onPress={() => openModal(item)}>
          <VectorIcon
            icon="FontAwesome"
            name="plus"
            size={16}
            color={Colors.Neon_Blue_Theme_Color}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
  const handleRemoveItem = index => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const renderCartItem = ({item, index}) => (
    <View style={ProductStockStyle.cartItemRow}>
      <View style={ProductStockStyle.cartItemRow1}>
        <Image
          source={{uri: stock_image_path + item.stock_image}}
          style={ProductStockStyle.cartItemImage}
        />
        <View>
          <Text style={ProductStockStyle.cartItemTitle}>
            {item.stock_sub_category}
          </Text>
          <Text style={ProductStockStyle.cartItemText}>
            Quantity: {item.quantity}
          </Text>
          <Text style={ProductStockStyle.cartAmountText}>
            $ {item.price.replace('$', '').trim() * item.quantity}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={ProductStockStyle.deleteIcon}
        onPress={() => handleRemoveItem(index)}>
        <VectorIcon
          icon="MaterialCommunityIcons"
          name="delete-outline"
          size={20}
          color="#ff8d94"
        />
      </TouchableOpacity>
    </View>
  );

  const handleSubmit = async () => {
    const token = LoginData.token;
    const id = LoginData?.user?.id;
    const franchiseid = {
      franchise_id: id,
    };
    const user = await AsyncStorage.getItem('User');
    const parsedUser = await JSON.parse(user);
    if (parsedUser.id) {
      const postData = cart.map(item => ({
        franchise_id: parsedUser.id,
        stock_id: item.id,
        stock_type: item.stock_type,
        stock_category: item.stock_sub_category,
        price: item.price,
        quantity: item.quantity,
        status: item.status,
      }));
      dispatch(SendOrderApi(postData)).then(res => {
        if (res.payload.status === true) {
          setCartModalVisible(false);
          dispatch(GetStockApi({token, franchiseid}));
          setIsModalToastVisible(true);
        }
      });
    }
  };

  return (
    <View style={ProductStockStyle.container}>
      <Header notificationIcon={true} backButton={true} route="Stock Order" />
      <View style={ProductStockStyle.searchContainer}>
        <View style={ProductStockStyle.sectionHeaderRow}>
          <Text style={ProductStockStyle.categoryName}>{category}</Text>
          <View style={ProductStockStyle.countPill}>
            <VectorIcon
              icon="MaterialCommunityIcons"
              name="format-list-bulleted-square"
              size={12}
              color={Colors.Neon_Blue_Theme_Color}
            />
            <Text style={ProductStockStyle.countPillText}>{stockCountLabel}</Text>
          </View>
        </View>
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleClear={handleClear}
          onSearch={handleSearch}
          placeholder="Search for Products"
        />
      </View>
      <View style={ProductStockStyle.listContainer}>
        {filteredStock?.length === 0 ? (
          <View style={ProductStockStyle.emptyState}>
            <Text style={ProductStockStyle.noCategoryText}>
              No Product found
            </Text>
          </View>
        ) : (
          <FlashList
            data={filteredStock}
            renderItem={renderProductItem}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="slide"
        onRequestClose={closeModal}>
        <View style={ProductStockStyle.modalContainer}>
          <View style={ProductStockStyle.modalContent}>
            <Text style={ProductStockStyle.modalTitle1}>Enter Quantity</Text>
            {Number(selectedProduct?.quantity) === 0 ? (
              <Text style={ProductStockStyle.outOfStock}>Out Of Stock</Text>
            ) : (
              <View>
                <Text style={ProductStockStyle.modalTitle}>
                  Stock Available : {selectedProduct?.quantity}
                </Text>
                <Text style={ProductStockStyle.modalTitle}>
                  Pack Size : {selectedProduct?.packet_quantity}
                </Text>
              </View>
            )}

            <Text style={ProductStockStyle.modalTitle}>
              Product : {selectedProduct?.stock_sub_category}
            </Text>
            {Number(selectedProduct?.quantity) !== 0 && (
              <View style={ProductStockStyle.quantityContainer}>
                <TouchableOpacity
                  onPress={decreaseQuantity}
                  style={ProductStockStyle.quantityButton}>
                  <Text style={ProductStockStyle.quantityButtonText}>-</Text>
                </TouchableOpacity>

                <TextInput
                  style={ProductStockStyle.quantityInput}
                  value={String(quantity)}
                  onChangeText={text => setQuantity(Number(text))}
                  keyboardType="numeric"
                />

                <TouchableOpacity
                  onPress={increaseQuantity}
                  style={ProductStockStyle.quantityButton}>
                  <Text style={ProductStockStyle.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={ProductStockStyle.modalButtonRow}>
              <TouchableOpacity
                style={[
                  ProductStockStyle.modalActionButton,
                  ProductStockStyle.closeActionButton,
                ]}
                onPress={closeModal}>
                <Text style={ProductStockStyle.modalActionText}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity
                disabled={Number(selectedProduct?.quantity) === 0}
                style={[
                  ProductStockStyle.modalActionButton,
                  Number(selectedProduct?.quantity) === 0
                    ? ProductStockStyle.disabledActionButton
                    : ProductStockStyle.addActionButton,
                ]}
                onPress={addToCart}>
                <Text style={ProductStockStyle.modalActionText}>
                  Add to Cart
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <TouchableOpacity
        style={ProductStockStyle.fabButton}
        onPress={() => setCartModalVisible(true)}>
        <VectorIcon
          icon="FontAwesome"
          name="shopping-cart"
          size={24}
          color="#fff"
        />
        {totalQuantity > 0 && (
          <View style={ProductStockStyle.cartBadge}>
            <Text style={ProductStockStyle.cartBadgeText}>{totalQuantity}</Text>
          </View>
        )}
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={cartModalVisible}
        animationType="slide"
        onRequestClose={() => setCartModalVisible(false)}>
        <View style={ProductStockStyle.modalContainer}>
          <View style={ProductStockStyle.modalContent1}>
            <View style={ProductStockStyle.cartLabelContainer}>
              <VectorIcon
                icon="FontAwesome5"
                name="shopping-cart"
                size={20}
                color={Colors.blue_theme_Color}
              />
              <Text style={ProductStockStyle.modalTitle1}>Cart</Text>
            </View>
            <View style={ProductStockStyle.cartListContainer}>
              {cart.length > 0 ? (
                <FlashList
                  data={cart}
                  renderItem={renderCartItem}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="always"
                  contentContainerStyle={ProductStockStyle.cartListContent}
                  keyExtractor={(item, index) => index.toString()}
                />
              ) : (
                <View style={ProductStockStyle.emptyState}>
                  <Text style={ProductStockStyle.noCategoryText}>
                    No product in Cart
                  </Text>
                </View>
              )}
            </View>
            {cart.length > 0 && (
              <View style={ProductStockStyle.totalAmountContainer}>
                <Text style={ProductStockStyle.totalAmountText}>
                  Total: ${totalAmount}
                </Text>
              </View>
            )}

            <View style={ProductStockStyle.cartActionsRow}>
              <TouchableOpacity
                style={[
                  ProductStockStyle.modalActionButton,
                  ProductStockStyle.closeActionButton,
                ]}
                onPress={() => setCartModalVisible(false)}>
                <Text style={ProductStockStyle.modalActionText}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  ProductStockStyle.modalActionButton,
                  ProductStockStyle.addActionButton,
                ]}
                onPress={handleSubmit}>
                <Text style={ProductStockStyle.modalActionText}>Send Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <ConfirmationAlert
        isVisible={isModalToastVisible}
        onOK={onPressOk}
        successAnimation={successAnimation}
        message="Order Sent Successfully!"
        okText="Ok"
        showCancelButton={false}
      />
      {SendOrderLoading && (
        <View style={ProductStockStyle.loaderContainer}>
          <ActivityIndicator color={Colors.Neon_Blue_Theme_Color} size={100} />
        </View>
      )}
    </View>
  );
};

export default ProductStock;
