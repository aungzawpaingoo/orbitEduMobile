// import React, { useContext, useEffect, useState } from 'react'
// import { StyleSheet, View, ScrollView, Image } from 'react-native'
// import { Text, Button, Divider } from 'react-native-paper'
// import { Dropdown } from 'react-native-element-dropdown'
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
// import { useNavigation } from '@react-navigation/native'
// import { AuthContext } from '../../context/AuthContext'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { StatusBar } from 'react-native'
// import API from '../../api/axios'
// import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';


// const PRIMARY = '#bfcc25'


// const ParentChooseSchool = () => {
//   const [schools, setSchools] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [selectedSchool, setSelectedSchool] = useState(null)
//   const [selectedBranch, setSelectedBranch] = useState(null)
//   const navigate = useNavigation()
//   const { setRole } = useContext(AuthContext)

//   useEffect(() => {
//     const loadSchools = async () => {
//       try {
//         setLoading(true);
//         const response = await API.get('/onboarding/schools-list');
//         setSchools(response.data);
//       } catch (error) {
//         console.error('Failed to fetch schools:', error.response?.status, error.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadSchools();
//   }, []);


//   return (
//     <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>

//       <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>


//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         <View style={styles.container}>
//           <View style={styles.header}>
//             <Text style={styles.subtitle}>Welcome Parents</Text>
//             <Text style={styles.title}>Choose a School</Text>
//             <Text style={styles.description}>
//               Select the school first. After this step, you will fill the admission
//               form and wait for your queue number.
//             </Text>
//           </View>

//           <Dropdown
//             style={styles.dropdown}
//             containerStyle={styles.dropdownContainer}
//             data={schools}
//             search
//             labelField="label"
//             valueField="value"
//             placeholder="Select School"
//             searchPlaceholder="Search school"
//             value={selectedSchool?.value}
//             onChange={item => {
//               setSelectedSchool(item)
//               setSelectedBranch(null)
//             }}
//             renderItem={item => (
//               <View style={styles.item}>
//                 <Ionicons name="planet" size={25} color="#bfcc25" style={styles.itemIcon} />
//                 <Text style={styles.itemText}>{item.label}</Text>
//               </View>
//             )}
//           />

//           {selectedSchool && selectedSchool.branches && (
//             <Dropdown
//               style={styles.dropdown}
//               containerStyle={styles.dropdownContainer}
//               data={selectedSchool.branches}
//               labelField="label"
//               valueField="value"
//               placeholder="Select Branch"
//               value={selectedBranch?.value}
//               onChange={item => setSelectedBranch(item)}
//             />
//           )}

//           {selectedSchool && (
//             <View style={styles.selectedCard}>
//               {/* <Text style={styles.selectedTitle}>{selectedSchool.label}</Text>

//               <Text style={styles.schoolInfo}>
//                 - {selectedBranch?.label || 'Select a branch'}
//               </Text>

//               <Text style={styles.schoolInfo}>
//                 - Trusted by thousands of parents
//               </Text>

//               <Divider style={styles.innerDivider} /> */}

//               <View style={styles.buttonRow}>
//                 <Button
//                   mode="outlined"
//                   buttonColor="white"
//                   textColor="black"
//                   style={styles.selectButton}
//                   contentStyle={styles.buttonContent}
//                   onPress={() => setRole(null)}
//                 >
//                   Back
//                 </Button>

//                 <Button
//                   mode="contained"
//                   buttonColor={PRIMARY}
//                   textColor="white"
//                   style={styles.selectButton}
//                   contentStyle={styles.buttonContent}
//                   disabled={!selectedBranch}
//                   onPress={() =>
//                     navigate.navigate('SchoolAdmission', {
//                       school: {
//                         id: selectedSchool.value,
//                         name: selectedSchool.label,
//                         image: selectedSchool.image,
//                       },
//                       branch: {
//                         id: selectedBranch.value,
//                         name: selectedBranch.label,
//                       },
//                     })
//                   }
//                 >
//                   Continue
//                 </Button>
//               </View>

//               {/* <Button onPress={()=>navigate.navigate('PaymentScreen')}>Payment Test</Button> */}

//             </View>
//           )}

//           <Divider style={styles.divider} />
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   )
// }

// export default ParentChooseSchool

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   scrollContent: {
//     paddingBottom: 24,
//   },
//   container: {
//     flex: 1,
//     paddingHorizontal: wp('6%'),
//   },
//   header: {
//     marginTop: 24,
//     marginBottom: 20,
//   },
//   subtitle: {
//     fontSize: wp('4%'),
//     color: PRIMARY,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   title: {
//     fontSize: wp('6.5%'),
//     fontWeight: '700',
//     color: '#000',
//     marginBottom: 10,
//   },
//   description: {
//     fontSize: wp('3.8%'),
//     color: '#555',
//     lineHeight: 22,
//   },
//   dropdown: {
//     height: 52,
//     borderColor: '#ddd',
//     borderWidth: 1,
//     borderRadius: 4,
//     paddingHorizontal: wp('3%'),
//     backgroundColor: '#fff',
//     marginBottom: 16,
//   },
//   dropdownContainer: {
//     borderRadius: 6,
//     borderColor: '#eee',
//   },
//   item: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 12,
//     paddingHorizontal: 6,
//   },
//   itemImage: {
//     width: wp('18%'),
//     height: wp('18%'),
//     borderRadius: wp('5%'),
//     marginRight: wp('3%'),
//   },
//   itemText: {
//     fontSize: 14,
//     color: '#000',
//     fontWeight: 'bold',
//     flex: 1,
//   },
//   itemIcon: {
//   marginRight: wp('3%'),
//   marginLeft:wp('1%'),
// },
//   selectedCard: {
//     marginTop: 20,
//   },
//   selectedTitle: {
//     fontSize: wp('5%'),
//     fontWeight: '700',
//     color: '#000',
//     marginBottom: 8,
//   },
//   schoolInfo: {
//     fontSize: wp('3.7%'),
//     color: '#444',
//     marginBottom: 6,
//   },
//   innerDivider: {
//     marginVertical: 20,
//     backgroundColor: '#eee',
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   selectButton: {
//     width: wp('40%'),
//     borderRadius: 4,
//     elevation: 0,
//   },
//   buttonContent: {
//     height: 48,
//   },
//   divider: {
//     marginVertical: 24,
//     backgroundColor: '#eee',
//   },
// })







// // import React, { useContext, useEffect, useState } from 'react'
// // import { StyleSheet, View, ScrollView, Image } from 'react-native'
// // import { Text, Button, Divider } from 'react-native-paper'
// // import { Dropdown } from 'react-native-element-dropdown'
// // import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
// // import { useNavigation } from '@react-navigation/native'
// // import { AuthContext } from '../../context/AuthContext'
// // import { SafeAreaView } from 'react-native-safe-area-context'
// // import { StatusBar } from 'react-native'
// // import API from '../../api/axios'

// // const PRIMARY = '#bfcc25'


// // const ParentChooseSchool = () => {
// //   const [schools, setSchools] = useState([])
// //   const [loading, setLoading] = useState(true)
// //   const [selectedSchool, setSelectedSchool] = useState(null)
// //   const [selectedBranch, setSelectedBranch] = useState(null)
// //   const navigate = useNavigation()
// //   const { setRole } = useContext(AuthContext)

// //   useEffect(() => {
// //     const loadSchools = async () => {
// //       try {
// //         setLoading(true);
// //         const response = await API.get('/onboarding/schools-list');
// //         setSchools(response.data);
// //       } catch (error) {
// //         console.error('Failed to fetch schools:', error.response?.status, error.message);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     loadSchools();
// //   }, []);


// //   return (
// //     <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>

// //       <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>


// //       <ScrollView
// //         showsVerticalScrollIndicator={false}
// //         contentContainerStyle={styles.scrollContent}
// //       >
// //         <View style={styles.container}>
// //           <View style={styles.header}>
// //             <Text style={styles.subtitle}>Welcome Parents</Text>
// //             <Text style={styles.title}>ကျောင်းအားရွေးချယ်ပါ</Text>
// //             <Text style={styles.description}>
// //               ကျောင်းအပ်နှံရန်အတွက် Dropdown ထဲမှ အပ်နှံမည့် ကျောင်း နှင့် branch အားရွေးချယ်ပေးပါ
// //             </Text>
// //           </View>

// //           <Dropdown
// //             style={styles.dropdown}
// //             containerStyle={styles.dropdownContainer}
// //             data={schools}
// //             search
// //             labelField="label"
// //             valueField="value"
// //             placeholder="Select School"
// //             searchPlaceholder="Search school"
// //             value={selectedSchool?.value}
// //             onChange={item => {
// //               setSelectedSchool(item)
// //               setSelectedBranch(null)
// //             }}
// //             renderItem={item => (
// //               <View style={styles.item}>
// //                 {/* <Image source={{ uri: item.image }} style={styles.itemImage} /> */}
// //                 <Image source={'https://img.freepik.com/premium-vector/school-icon_313674-31138.jpg'} style={styles.itemImage} />

// //                 <Text style={styles.itemText}>{item.label}</Text>
// //               </View>
// //             )}
// //           />

// //           {selectedSchool && selectedSchool.branches && (
// //             <Dropdown
// //               style={styles.dropdown}
// //               containerStyle={styles.dropdownContainer}
// //               data={selectedSchool.branches}
// //               labelField="label"
// //               valueField="value"
// //               placeholder="Select Branch"
// //               value={selectedBranch?.value}
// //               onChange={item => setSelectedBranch(item)}
// //             />
// //           )}

// //           {selectedSchool && (
// //             <View style={styles.selectedCard}>
// //               {/* <Text style={styles.selectedTitle}>{selectedSchool.label}</Text> */}

// //               {/* <Text style={styles.schoolInfo}>
// //                 - {selectedBranch?.label || 'Select a branch'}
// //               </Text> */}

// //               {/* <Text style={styles.schoolInfo}>
// //                 - Trusted by thousands of parents
// //               </Text> */}

// //               <Divider style={styles.innerDivider} />

// //               <View style={styles.buttonRow}>
// //                 <Button
// //                   mode="outlined"
// //                   buttonColor="white"
// //                   textColor="black"
// //                   style={styles.selectButton}
// //                   contentStyle={styles.buttonContent}
// //                   onPress={() => setRole(null)}
// //                 >
// //                   နောက်သို့
// //                 </Button>

// //                 <Button
// //                   mode="contained"
// //                   buttonColor={PRIMARY}
// //                   textColor="white"
// //                   style={styles.selectButton}
// //                   contentStyle={styles.buttonContent}
// //                   disabled={!selectedBranch}
// //                   onPress={() =>
// //                     navigate.navigate('SchoolAdmission', {
// //                       school: {
// //                         id: selectedSchool.value,
// //                         name: selectedSchool.label,
// //                         image: selectedSchool.image,
// //                       },
// //                       branch: {
// //                         id: selectedBranch.value,
// //                         name: selectedBranch.label,
// //                       },
// //                     })
// //                   }
// //                 >
// //                   ရှေ့ဆက်ရန်
// //                 </Button>
// //               </View>

// //               {/* <Button onPress={()=>navigate.navigate('PaymentScreen')}>Payment Test</Button> */}

// //             </View>
// //           )}

// //           <Divider style={styles.divider} />
// //         </View>
// //       </ScrollView>
// //     </SafeAreaView>
// //   )
// // }

// // export default ParentChooseSchool

// // const styles = StyleSheet.create({
// //   safe: {
// //     flex: 1,
// //     backgroundColor: '#fff',
// //   },
// //   scrollContent: {
// //     paddingBottom: 24,
// //   },
// //   container: {
// //     flex: 1,
// //     paddingHorizontal: wp('6%'),
// //   },
// //   header: {
// //     marginTop: 24,
// //     marginBottom: 20,
// //   },
// //   subtitle: {
// //     fontSize: wp('4%'),
// //     color: PRIMARY,
// //     fontWeight: '600',
// //     marginBottom: 4,
// //   },
// //   title: {
// //     fontSize: wp('6.5%'),
// //     fontWeight: '700',
// //     color: '#000',
// //     marginBottom: 10,
// //   },
// //   description: {
// //     fontSize: wp('3.8%'),
// //     color: '#555',
// //     lineHeight: 22,
// //   },
// //   dropdown: {
// //     height: 52,
// //     borderColor: '#ddd',
// //     borderWidth: 1,
// //     borderRadius: 4,
// //     paddingHorizontal: wp('3%'),
// //     backgroundColor: '#fff',
// //     marginBottom: 16,
// //   },
// //   dropdownContainer: {
// //     borderRadius: 6,
// //     borderColor: '#eee',
// //   },
// //   item: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     paddingVertical: 12,
// //     paddingHorizontal: 6,
// //   },
// //   itemImage: {
// //     width: wp('18%'),
// //     height: wp('18%'),
// //     borderRadius: wp('5%'),
// //     marginRight: wp('3%'),
// //   },
// //   itemText: {
// //     fontSize: 14,
// //     color: '#000',
// //     fontWeight: 'bold',
// //     flex: 1,
// //   },
// //   selectedCard: {
// //     marginTop: 20,
// //   },
// //   selectedTitle: {
// //     fontSize: wp('5%'),
// //     fontWeight: '700',
// //     color: '#000',
// //     marginBottom: 8,
// //   },
// //   schoolInfo: {
// //     fontSize: wp('3.7%'),
// //     color: '#444',
// //     marginBottom: 6,
// //   },
// //   innerDivider: {
// //     marginVertical: 20,
// //     backgroundColor: '#eee',
// //   },
// //   buttonRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //   },
// //   selectButton: {
// //     width: wp('40%'),
// //     borderRadius: 4,
// //     elevation: 0,
// //   },
// //   buttonContent: {
// //     height: 48,
// //   },
// //   divider: {
// //     marginVertical: 24,
// //     backgroundColor: '#eee',
// //   },
// // })





import React, { useContext, useEffect, useState } from 'react'
import { StyleSheet, View, ScrollView, Image } from 'react-native'
import { Text, Button, Divider } from 'react-native-paper'
import { Dropdown } from 'react-native-element-dropdown'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useNavigation } from '@react-navigation/native'
import { AuthContext } from '../../context/AuthContext'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'react-native'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const PRIMARY = '#bfcc25'

// Dummy schools data
const dummySchools = [
  {
    value: 1,
    label: 'International School of Myanmar',
    image: 'https://img.freepik.com/premium-vector/school-icon_313674-31138.jpg',
    branches: [
      { value: 101, label: 'Yangon Main Campus' },
      { value: 102, label: 'Mandalay Campus' },
      { value: 103, label: 'Naypyitaw Campus' },
    ]
  },
  {
    value: 2,
    label: 'St. Paul\'s High School',
    image: 'https://img.freepik.com/premium-vector/school-icon_313674-31138.jpg',
    branches: [
      { value: 201, label: 'Bahan Township' },
      { value: 202, label: 'Sanchaung Township' },
      { value: 203, label: 'Hlaing Township' },
    ]
  },
  {
    value: 3,
    label: 'Basic Education High School No. 1',
    image: 'https://img.freepik.com/premium-vector/school-icon_313674-31138.jpg',
    branches: [
      { value: 301, label: 'Dagon Township' },
      { value: 302, label: 'Kamayut Township' },
      { value: 303, label: 'Mayangone Township' },
    ]
  },
  {
    value: 4,
    label: 'Methodist English High School',
    image: 'https://img.freepik.com/premium-vector/school-icon_313674-31138.jpg',
    branches: [
      { value: 401, label: 'Kyauktada Township' },
      { value: 402, label: 'Pabedan Township' },
      { value: 403, label: 'Botataung Township' },
    ]
  },
  {
    value: 5,
    label: 'Myanmar International School',
    image: 'https://img.freepik.com/premium-vector/school-icon_313674-31138.jpg',
    branches: [
      { value: 501, label: 'Parami Campus' },
      { value: 502, label: 'Inya Campus' },
      { value: 503, label: 'Kabar Aye Campus' },
    ]
  },
  {
    value: 6,
    label: 'Yangon International School',
    image: 'https://img.freepik.com/premium-vector/school-icon_313674-31138.jpg',
    branches: [
      { value: 601, label: 'Golden Valley' },
      { value: 602, label: 'University Avenue' },
      { value: 603, label: 'Kaba Aye Pagoda Road' },
    ]
  }
];

const ParentChooseSchool = () => {
  const [schools, setSchools] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedSchool, setSelectedSchool] = useState(null)
  const [selectedBranch, setSelectedBranch] = useState(null)
  const navigate = useNavigation()
  const { setRole } = useContext(AuthContext)

  useEffect(() => {
    const loadSchools = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Use dummy data instead of API call
        setSchools(dummySchools);
        console.log('Schools loaded:', dummySchools.length);
      } catch (error) {
        console.error('Failed to fetch schools:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSchools();
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>

      <StatusBar backgroundColor="#bfcc25" barStyle="light-content"></StatusBar>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.subtitle}>Welcome Parents</Text>
            <Text style={styles.title}>Choose a School</Text>
            <Text style={styles.description}>
              Select the school first. After this step, you will fill the admission
              form and wait for your queue number.
            </Text>
          </View>

          <Dropdown
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            data={schools}
            search
            labelField="label"
            valueField="value"
            placeholder="Select School"
            searchPlaceholder="Search school"
            value={selectedSchool?.value}
            onChange={item => {
              setSelectedSchool(item)
              setSelectedBranch(null)
            }}
            renderItem={item => (
              <View style={styles.item}>
                <Ionicons name="planet" size={25} color="#bfcc25" style={styles.itemIcon} />
                <Text style={styles.itemText}>{item.label}</Text>
              </View>
            )}
          />

          {selectedSchool && selectedSchool.branches && (
            <Dropdown
              style={styles.dropdown}
              containerStyle={styles.dropdownContainer}
              data={selectedSchool.branches}
              labelField="label"
              valueField="value"
              placeholder="Select Branch"
              value={selectedBranch?.value}
              onChange={item => setSelectedBranch(item)}
            />
          )}

          {selectedSchool && (
            <View style={styles.selectedCard}>
              <View style={styles.buttonRow}>
                <Button
                  mode="outlined"
                  buttonColor="white"
                  textColor="black"
                  style={styles.selectButton}
                  contentStyle={styles.buttonContent}
                  onPress={() => setRole(null)}
                >
                  Back
                </Button>

                <Button
                  mode="contained"
                  buttonColor={PRIMARY}
                  textColor="white"
                  style={styles.selectButton}
                  contentStyle={styles.buttonContent}
                  disabled={!selectedBranch}
                  onPress={() =>
                    navigate.navigate('SchoolAdmission', {
                      school: {
                        id: selectedSchool.value,
                        name: selectedSchool.label,
                        image: selectedSchool.image,
                      },
                      branch: {
                        id: selectedBranch.value,
                        name: selectedBranch.label,
                      },
                    })
                  }
                >
                  Continue
                </Button>
              </View>
            </View>
          )}

          <Divider style={styles.divider} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ParentChooseSchool

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  container: {
    flex: 1,
    paddingHorizontal: wp('6%'),
  },
  header: {
    marginTop: 24,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: wp('4%'),
    color: PRIMARY,
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    fontSize: wp('6.5%'),
    fontWeight: '700',
    color: '#000',
    marginBottom: 10,
  },
  description: {
    fontSize: wp('3.8%'),
    color: '#555',
    lineHeight: 22,
  },
  dropdown: {
    height: 52,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: wp('3%'),
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  dropdownContainer: {
    borderRadius: 6,
    borderColor: '#eee',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 6,
  },
  itemImage: {
    width: wp('18%'),
    height: wp('18%'),
    borderRadius: wp('5%'),
    marginRight: wp('3%'),
  },
  itemText: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
    flex: 1,
  },
  itemIcon: {
    marginRight: wp('3%'),
    marginLeft: wp('1%'),
  },
  selectedCard: {
    marginTop: 20,
  },
  selectedTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  schoolInfo: {
    fontSize: wp('3.7%'),
    color: '#444',
    marginBottom: 6,
  },
  innerDivider: {
    marginVertical: 20,
    backgroundColor: '#eee',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectButton: {
    width: wp('40%'),
    borderRadius: 4,
    elevation: 0,
  },
  buttonContent: {
    height: 48,
  },
  divider: {
    marginVertical: 24,
    backgroundColor: '#eee',
  },
})











