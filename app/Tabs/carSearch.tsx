import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const CarFilterView = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedMake, setSelectedMake] = useState('Makes & Models');
  const [selectedProvince, setSelectedProvince] = useState('Province');
  const [priceType, setPriceType] = useState('price'); // 'price' or 'monthly'
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minYear, setMinYear] = useState('');
  const [maxYear, setMaxYear] = useState('');
  const [showMakeModal, setShowMakeModal] = useState(false);
  const [showProvinceModal, setShowProvinceModal] = useState(false);
  const [showMinPriceModal, setShowMinPriceModal] = useState(false);
  const [showMaxPriceModal, setShowMaxPriceModal] = useState(false);
  const [showMinYearModal, setShowMinYearModal] = useState(false);
  const [showMaxYearModal, setShowMaxYearModal] = useState(false);

  // Sample data - replace with your actual data
  const makes = [
    'Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes-Benz', 'Audi', 'Nissan', 'Hyundai'
  ];
  
  const provinces = [
    'Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape', 'Free State', 
    'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape'
  ];

  const priceRanges = [
    'R50,000', 'R100,000', 'R150,000', 'R200,000', 'R250,000', 'R300,000', 
    'R400,000', 'R500,000', 'R750,000', 'R1,000,000'
  ];

  const years = Array.from({ length: 25 }, (_, i) => (2025 - i).toString());

  const clearAllFilters = () => {
    setSearchText('');
    setSelectedMake('Makes & Models');
    setSelectedProvince('Province');
    setPriceType('price');
    setMinPrice('');
    setMaxPrice('');
    setMinYear('');
    setMaxYear('');
  };

type DropdownProps = {
    label: string;
    value: string;
    onPress: () => void;
    style?: object;
};

type DropdownModalProps = {
    visible: boolean;
    onClose: () => void;
    data: string[];
    onSelect: (item: string) => void;
    title: string;
};

const Dropdown: React.FC<DropdownProps> = ({ label, value, onPress, style }) => (
    <TouchableOpacity style={[styles.dropdown, style]} onPress={onPress}>
        <Text style={[styles.dropdownText, value === label && styles.placeholderText]}>
            {value}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#666" />
    </TouchableOpacity>
);

  const DropdownModal = ({ visible, onClose, data, onSelect, title }: DropdownModalProps) => (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  onSelect(item);
                  onClose();
                }}
              >
                <Text style={styles.modalItemText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  type RadioButtonProp ={
    selected: boolean,
    onPress: () => void,
    label : string
  }

  const RadioButton : React.FC<RadioButtonProp> = ({ selected, onPress, label }) => (
    <TouchableOpacity style={styles.radioContainer} onPress={onPress}>
      <View style={[styles.radioButton, selected && styles.radioButtonSelected]}>
        {selected && <View style={styles.radioButtonInner} />}
      </View>
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Try 'Kia Picanto'"
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Make & Models and Province Dropdowns */}
        <View style={styles.row}>
          <Dropdown
            label="Makes & Models"
            value={selectedMake}
            onPress={() => setShowMakeModal(true)}
            style={styles.halfWidth}
          />
          <Dropdown
            label="Province"
            value={selectedProvince}
            onPress={() => setShowProvinceModal(true)}
            style={styles.halfWidth}
          />
        </View>

        {/* Price Type Radio Buttons */}
        <View style={styles.radioRow}>
          <RadioButton
            selected={priceType === 'price'}
            onPress={() => setPriceType('price')}
            label="Price"
          />
          <RadioButton
            selected={priceType === 'monthly'}
            onPress={() => setPriceType('monthly')}
            label="Monthly payment*"
          />
          <Ionicons name="information-circle-outline" size={16} color="#666" />
        </View>

        {/* Price Range */}
        <View style={styles.row}>
          <Dropdown
            label="Min Price"
            value={minPrice || 'Min Price'}
            onPress={() => setShowMinPriceModal(true)}
            style={styles.halfWidth}
          />
          <Dropdown
            label="Max Price"
            value={maxPrice || 'Max Price'}
            onPress={() => setShowMaxPriceModal(true)}
            style={styles.halfWidth}
          />
        </View>

        {/* Year Range */}
        <View style={styles.row}>
          <Dropdown
            label="Min Year"
            value={minYear || 'Min Year'}
            onPress={() => setShowMinYearModal(true)}
            style={styles.halfWidth}
          />
          <Dropdown
            label="Max Year"
            value={maxYear || 'Max Year'}
            onPress={() => setShowMaxYearModal(true)}
            style={styles.halfWidth}
          />
        </View>

        {/* Clear All Button */}
        <TouchableOpacity style={styles.clearButton} onPress={clearAllFilters}>
          <Ionicons name="trash-outline" size={16} color="#dc3545" />
          <Text style={styles.clearButtonText}>Clear All</Text>
        </TouchableOpacity>

        {/* Search Button */}
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search 75265 Cars</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modals */}
      <DropdownModal
        visible={showMakeModal}
        onClose={() => setShowMakeModal(false)}
        data={makes}
        onSelect={setSelectedMake}
        title="Select Make"
      />

      <DropdownModal
        visible={showProvinceModal}
        onClose={() => setShowProvinceModal(false)}
        data={provinces}
        onSelect={setSelectedProvince}
        title="Select Province"
      />

      <DropdownModal
        visible={showMinPriceModal}
        onClose={() => setShowMinPriceModal(false)}
        data={priceRanges}
        onSelect={setMinPrice}
        title="Select Min Price"
      />

      <DropdownModal
        visible={showMaxPriceModal}
        onClose={() => setShowMaxPriceModal(false)}
        data={priceRanges}
        onSelect={setMaxPrice}
        title="Select Max Price"
      />

      <DropdownModal
        visible={showMinYearModal}
        onClose={() => setShowMinYearModal(false)}
        data={years}
        onSelect={setMinYear}
        title="Select Min Year"
      />

      <DropdownModal
        visible={showMaxYearModal}
        onClose={() => setShowMaxYearModal(false)}
        data={years}
        onSelect={setMaxYear}
        title="Select Max Year"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  halfWidth: {
    flex: 0.48,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#e9ecef',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  placeholderText: {
    color: '#666',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#666',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioButtonSelected: {
    borderColor: '#333',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#333',
  },
  radioLabel: {
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginBottom: 16,
  },
  clearButtonText: {
    color: '#dc3545',
    fontSize: 16,
    marginLeft: 4,
  },
  searchButton: {
    backgroundColor: '#dc3545',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '60%',
    paddingTop: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  modalItem: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
  },
});

export default CarFilterView;