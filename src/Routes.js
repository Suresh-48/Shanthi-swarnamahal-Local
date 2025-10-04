import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

//ICONS
import IconUser from 'react-native-vector-icons/FontAwesome5';
import Service from 'react-native-vector-icons/MaterialIcons';
import IconSettings from 'react-native-vector-icons/Ionicons';
import Document from 'react-native-vector-icons/FontAwesome';
import NoteBook from 'react-native-vector-icons/MaterialCommunityIcons';

//COMPONENTS
import Login from './Screens/Login/Login';
import ForgotPassword from './Screens/Login/ForgotPassword';
import GetStartedScreen from './Screens/Login/GetStartedScreen';
import CreateTechnician from './Screens/Technician/CreateTechnician';
import TechnicianGeneral from './Screens/Technician/EditTechnician/TechnicianGenral';
import TechniciansList from './Screens/Technician/TechniciansList';
import CreateEmployee from './Screens/Employee/CreateEmployee';
import EmployeesList from './Screens/Employee/EmployeesList';
import CustomDrawer from './CustomDrawer';
import EditAttendance from './Screens/Attendance/EditAttendance/EditAttendance';
import EmployeePermission from './Screens/Attendance/EditAttendance/EmployeePermission';
import EmployeeLeave from './Screens/Attendance/EditAttendance/EmployeeLeave';
import HomeScreen from './Screens/HomeScreen/Index';
import CreateInwardProduct from './Screens/Inward/CreateInwardProduct.js';
import CreateInwardProductBilling from './Screens/Inward/CreateInwardProductBilling.js';
import InwardProductList from './Screens/Inward/InwardProductList.js';
import InwardProductBillingList from './Screens/Inward/InwardProductBillingList.js';
import EditInwardProductBillingDetails from './Screens/Inward/EditInwardProductBillingDetails.js';
import EditInwardProduct from './Screens/Inward/EditInwardProduct.js';
import EmployeeGeneral from './Screens/Employee/EditEmployee/EmployeeGeneral';
import EmployeeAttachment from './Screens/Employee/EditEmployee/EmployeeAttachment';
import EmployeeBankDetails from './Screens/Employee/EditEmployee/EmployeeBankDetails';
import Attendance from './Screens/Attendance/AttendanceList';
import CreateAttendance from './Screens/Attendance/CreateAttendance';
import TechnicianAttachment from './Screens/Technician/EditTechnician/TechnicianAttachment';
import AttendanceReports from './Screens/AttendanceReports';
// import JewelMaking from './Screens/JewelMaking/JewelMaking';
// import JewelMakingsList from './Screens/JewelMaking/JewelMakingsList';
// import General from './Screens/JewelMaking/EditJewelMaking/General';
// import RequestedDesign from './Screens/JewelMaking/EditJewelMaking/RequestedDesign';
// import CompletedDesign from './Screens/JewelMaking/EditJewelMaking/CompletedDesign';
import AachariList from './Screens/Aachari/AachariList';
import CreateAachari from './Screens/Aachari/CreateAachari';
import AachariGeneral from './Screens/Aachari/EditAachari/AachariGeneral';
import AachariBankDetails from './Screens/Aachari/EditAachari/AachariBankDetails';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import StatusOpen from './Screens/JewelMaking/JewelStatus/StatusOpen';
// import StatusInprogress from './Screens/JewelMaking/JewelStatus/StatusInprogress';
// import StatusReview from './Screens/JewelMaking/JewelStatus/StatusReview';
// import StatusCompleted from './Screens/JewelMaking/JewelStatus/StatusCompleted';
import CreateOutwardProduct from './Screens/Outward/CreateOutwardProduct';
import ProductOutwardList from './Screens/Outward/ProductOutwardList';
import OutwardProductReport from './Screens/Outward/OutwardProductReport';
import EmployeeReport from './Screens/EmployeeReport/EmployeeReport';
import UserPermission from './Screens/Employee/EditEmployee/UserPermission';
import Api from './Api';
import OnlinePaymentCreate from './Screens/OnlinePaymentRecords/OnlinePaymentCreate';
import OnlinePaymentList from './Screens/OnlinePaymentRecords/OnlinePaymentList';
import EditOnlinePayment from './Screens/OnlinePaymentRecords/EditOnlinePayment';
import DocumentCreate from './Screens/DocumentUpload/DocumentCreate';
import DocumentDetail from './Screens/DocumentUpload/DocumentDetail';
import DocumentList from './Screens/DocumentUpload/DocumentList';
import UsersCreate from './Screens/Users/UsersCreate';
import UsersList from './Screens/Users/UsersList';
import UsersEdit from './Screens/Users/UsersEdit';
import Master from './Screens/Master/Master';
import MasterCreate from './Screens/Master/MasterCreate';
import EditMaster from './Screens/Master/EditMaster';
import CreateInwardProductCategory from './Screens/Inward/CreateInwardProductCategory';
import FaceApp from './Screens/faceApi/Verification';
import FaceRegistration from './Screens/faceApi/Registration';
// import FaceVerification from "./Screens/faceApi/Verification";
import WipeData from './Screens/WipeData/wipeData';
import EmployeeIndividualReport from './Screens/AttendanceReports/EmpyIndiualAttanceRprt';
import EmployeeAttendanceRewards from './Screens/AttendanceReports/EmpAttendanRewards';
import HoardingsCreate from './Screens/HoardingsScreen/HoardingsCreate.js';
import HoardingsBill from './Screens/HoardingsScreen/HoardingsBill';
import HoardingsList from './Screens/HoardingsScreen/HoardingsList';
import EditHoardingsBill from './Screens/HoardingsScreen/EditHoardingsBill';
import PaymentReport from './Screens/Inward/PaymentReport';
import ServicesList from './Screens/Services/ServicesList';
import CreateServices from './Screens/Services/CreateServices';
import EditServices from './Screens/Services/EditServices';
import CreateHallMark from './Screens/HallMark/CreateHallMark';
import EditHallMark from './Screens/HallMark/EditHallMark';
import HallMarkList from './Screens/HallMark/HallMarkList';
import CreateSocialMedia from './Screens/SocialMedia/CreateSocialMedia';
import EditSocialMedia from './Screens/SocialMedia/EditSocialMedia';
import SocialMediaList from './Screens/SocialMedia/SocialMediaList';
import CreateFoodAndSnacks from './Screens/FoodAndSnacks/CreateFoodAndSnacks';
import FoodList from './Screens/FoodAndSnacks/FoodList';
import SnacksList from './Screens/FoodAndSnacks/SnacksList';
import ExpensesCreate from './Screens/Expenses/ExpensesCreate';
import ExpensesBill from './Screens/Expenses/ExpensesBill';
import ExpensesList from './Screens/Expenses/ExpensesList';
import ExpensesEdit from './Screens/Expenses/ExpensesEdit';
import SpecificExpensesList from './Screens/Expenses/SpecificExpensesList';
import ServiceDueDate from './Screens/Services/ServiceDueDate';
import FoodAndSnacksEdit from './Screens/FoodAndSnacks/FoodAndSnacksEdit';
import TodaySocialMediaList from './Screens/SocialMedia/TodaySocialMediaList';
import OverallSocialMediaList from './Screens/SocialMedia/OverallSocialMediaList';
import AdminEdit from './Screens/Admin/AdminEdit.js';
import DealersHoardingDetails from './Screens/HoardingsScreen/DealersHoardingDetails.js';
import HoardingsHeader from './Screens/HoardingsScreen/HoardingsHeader.js';
import OG_CALC from './Screens/OG_CALCULATOR/OG_CALC.js';
import TeaList from './Screens/FoodAndSnacks/TeaList.js';

const Drawer = createDrawerNavigator();

const Stack = createNativeStackNavigator();

const Tab = createMaterialTopTabNavigator();

function FoodAndSnacksTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="create_foodandsnacks"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 10, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="create_foodandsnacks"
        options={{
          title: 'Count',
        }}>
        {() => <CreateFoodAndSnacks {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="food_list"
        options={{
          title: 'Food List',
        }}>
        {() => <FoodList {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="snacks_list"
        options={{
          title: 'Snack List',
        }}>
        {() => <SnacksList {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="tea_list"
        options={{
          title: 'Tea List',
        }}>
        {() => <TeaList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function HoardingsScreenTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="hoardings_header"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 12, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="hoardings_header"
        options={{
          title: 'Header',
        }}>
        {() => <HoardingsHeader {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="hoardings_bill"
        options={{
          title: 'Bill',
        }}>
        {() => <HoardingsBill {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="hoardings_list"
        options={{
          title: 'List',
        }}>
        {() => <HoardingsList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function JewelStatusTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="status_open"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 10, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="status_open"
        options={{
          title: 'Open',
        }}>
        {() => <StatusOpen {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="status_inprogress"
        options={{
          title: 'Inprogress',
        }}>
        {() => <StatusInprogress {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="status_review"
        options={{
          title: 'Review',
        }}>
        {() => <StatusReview {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="status_completed"
        options={{
          title: 'Completed',
        }}>
        {() => <StatusCompleted {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function SocialMediaTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="today_social_media_list"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="today_social_media_list"
        options={{
          title: 'Today List',
        }}>
        {() => <TodaySocialMediaList {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="overall_social_media_list"
        options={{
          title: 'Overall List',
        }}>
        {() => <OverallSocialMediaList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function AachariTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="aachari_general"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 12, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="aachari_general"
        options={{
          title: 'General',
        }}>
        {() => <AachariGeneral {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="aachari_bank_details"
        options={{
          title: 'Bank Details',
        }}>
        {() => <AachariBankDetails {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function JewelMakingTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="general"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 12, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="general"
        options={{
          title: 'General',
        }}>
        {() => <General {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="requested_design"
        options={{
          title: 'Requested Design',
        }}>
        {() => <RequestedDesign {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="completed_design"
        options={{
          title: 'Completed Design',
        }}>
        {() => <CompletedDesign {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function EditEmployeeTabRoot(props) {
  const [userRole, setUserRole] = useState();

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setUserRole(userRole);
  };
  useEffect(() => {
    getUserRole();
  }, []);
  return (
    <Tab.Navigator
      initialRouteName="employee_general"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 8, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="employee_general"
        options={{
          title: 'General',
        }}>
        {() => <EmployeeGeneral {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="employee_bank_details"
        options={{
          title: 'Bank Details',
        }}>
        {() => <EmployeeBankDetails {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="employee_attachment"
        options={{
          title: 'Attachments',
        }}>
        {() => <EmployeeAttachment {...props} />}
      </Tab.Screen>
      {/* {userRole === 'admin' ? null : (
        <Tab.Screen
          name="user_permission"
          options={{
            title: 'User Permission',
          }}>
          {() => <UserPermission {...props} />}
        </Tab.Screen>
      )} */}
    </Tab.Navigator>
  );
}
function EditTechnicianTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="technician_general"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="technician_general"
        options={{
          title: 'General',
        }}>
        {() => <TechnicianGeneral {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="technician_attachment"
        options={{
          title: 'Billings',
        }}>
        {() => <TechnicianAttachment {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
function EditAttendanceTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="edit_attendance"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 11, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="attendance_general"
        options={{
          title: 'Attendances',
        }}>
        {() => <EditAttendance {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="attendance_permission"
        options={{
          title: 'Permissions',
        }}>
        {() => <EmployeePermission {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="attendance_leave"
        options={{
          title: 'Leaves',
        }}>
        {() => <EmployeeLeave {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
function ProductInwardTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="product_inward_details"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="product_inward_details"
        options={{
          title: 'Edit Product',
        }}>
        {() => <EditInwardProduct {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="inward_product_billing_list"
        options={{
          title: 'Billings',
        }}>
        {() => <InwardProductBillingList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
function ExpensesTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="create"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="create"
        options={{
          title: 'Create',
        }}>
        {() => <ExpensesCreate {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="bill"
        options={{
          title: 'Bill',
        }}>
        {() => <ExpensesBill {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="list"
        options={{
          title: 'List',
        }}>
        {() => <ExpensesList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
function AttandanceTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="attendance_header"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="attendance_header"
        options={{
          title: 'Create',
        }}>
        {() => <Attendance {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="permission"
        options={{
          title: 'Permission',
        }}>
        {() => <EmployeePermission {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="Leave"
        options={{
          title: 'Leave',
        }}>
        {() => <EmployeeLeave {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
function EmployeeAttandanceTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="attendance_Report_header"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      {/* <Tab.Screen
        name="attendance_Report_header"
        options={{
          title: 'Attendance Report',
        }}>
        {() => <EmployeeIndividualReport {...props} />}
      </Tab.Screen> */}
      <Tab.Screen
        name="permission"
        options={{
          title: 'Employee Rewards',
        }}>
        {() => <EmployeeAttendanceRewards {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function OnlinePaymentRecordTab(props) {
  return (
    <Tab.Navigator
      initialRouteName="online_payment_record_create"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="online_payment_create"
        options={{
          title: 'Payment Create',
        }}>
        {() => <OnlinePaymentCreate {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="online_payment_list"
        options={{
          title: 'Payment List',
        }}>
        {() => <OnlinePaymentList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function DocumentUpload(props) {
  return (
    <Tab.Navigator
      initialRouteName="document_upload_records"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="document_create"
        options={{
          title: 'Create',
        }}>
        {() => <DocumentCreate {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="document_detail"
        options={{
          title: 'Detail',
        }}>
        {() => <DocumentDetail {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="document_list"
        options={{
          title: 'List',
        }}>
        {() => <DocumentList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
function InwardTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="product_inward_list"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="product_inward_list"
        options={{
          title: 'Create',
        }}>
        {() => <InwardProductList {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="inward_product_billing_list"
        options={{
          title: 'Billings',
        }}>
        {() => <InwardProductBillingList {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function InwardProductCreateTabRoot(props) {
  return (
    <Tab.Navigator
      initialRouteName="inward_product_category"
      screenOptions={{
        tabBarLabelStyle: {fontSize: 14, fontWeight: 'bold'},
        tabBarStyle: {backgroundColor: '#0D59A9'},
        tabBarActiveTintColor: '#fff',
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
        },
      }}>
      <Tab.Screen
        name="inward_product_category"
        options={{
          title: 'Create Category',
        }}>
        {() => <CreateInwardProductCategory {...props} />}
      </Tab.Screen>
      <Tab.Screen
        name="create_inward_product_billing"
        options={{
          title: 'Create Billing',
        }}>
        {() => <CreateInwardProductBilling {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function DrawerRoot(props) {
  // const userRole = props?.route?.params?.role;

  const [permissionData, setPermissionData] = useState(
    props?.route?.params?.data ? props?.route?.params?.data : '',
  );
  const [userRole, setUserRole] = useState();
  const [dataAccess, setDataAccess] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          // The value previously saved in AsyncStorage as a string
          const dataAccess = JSON.parse(value);
          // Do something with the retrieved dataAccess object
          setDataAccess(dataAccess);
        }

        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, []);

  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      initialRouteName="home_screen"
      screenOptions={{
        drawerActiveBackgroundColor: '#0D59A9',
        drawerActiveTintColor: '#fff',
        drawerInactiveTintColor: 'black',
        drawerLabelStyle: {
          marginLeft: -20,
          fontFamily: 'Roboto-Medium',
          fontSize: 16,
          fontWeight: '600',
        },
      }}>
      <Drawer.Screen
        name="home_screen"
        options={{
          title: 'Shanthi SwarnaMahal',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#0D59A9',
          },
          headerTintColor: '#fff',
          drawerLabel: 'Home',
          drawerIcon: ({color}) => (
            <View style={styles.iconWidth}>
              <IconSettings name="home" size={22} color={color} />
            </View>
          ),
        }}
        component={HomeScreen}
      />
      {userRole === 'super_admin' ||
      permissionData[0]?.empMain ||
      dataAccess[0]?.empMain ? (
        <Drawer.Screen
          name="employee_list"
          options={{
            title: 'Employee Details',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Employees',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconUser name="user-tie" size={22} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={EmployeesList}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.empReportMain ||
      dataAccess[0]?.empReportMain ? (
        <Drawer.Screen
          name="employee_report"
          options={{
            title: 'Employees Report',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Employee Report',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <Document name="file-text" size={22} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={22} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={EmployeeReport}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.usersMain ||
      dataAccess[0]?.usersMain ? (
        <Drawer.Screen
          name="users_list"
          options={{
            title: 'Users',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Users',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <Document name="users" size={20} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={UsersList}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.masterMain ||
      dataAccess[0]?.masterMain ? (
        <Drawer.Screen
          name="master"
          options={{
            title: 'Master',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Master',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <NoteBook name="mastodon" size={25} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={Master}
        />
      ) : null}

      {/* {userRole === 'super_admin' || permissionData.empView  ? (
        <Drawer.Screen
          name="aachari_list"
          options={{
            title: 'Aachari List',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Aachari',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconTech name="engineering" size={26} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={22} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={AachariList}
        />
      ) : null} */}

      {/* {userRole === 'super_admin' || permissionData.empView === true ? (
        <Drawer.Screen
          name="technician_list"
          options={{
            title: 'Technicians List',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Technicians',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconTech name="handyman" size={22} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={22} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={TechniciansList}
        />
      ) : null} */}

      {/* {userRole === 'super_admin' || permissionData.empView === true ? (
        <Drawer.Screen
          name="jewel_makings_list"
          options={{
            title: 'Jewel Makings',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Jewel Makings',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <Document name="diamond" size={21} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={22} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={JewelMakingsList}
        />
      ) : null} */}

      {userRole === 'super_admin' ||
      permissionData[0]?.attendanceMain ||
      dataAccess[0]?.attendanceMain ? (
        <Drawer.Screen
          name="attendance"
          options={{
            title: 'Attendance',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Attendance',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconUser name="clipboard-list" size={22} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={AttandanceTabRoot}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.rewardsPermission ||
      dataAccess[0]?.rewardsPermission ? (
        <Drawer.Screen
          name="employee_attendance_report_tab_root"
          options={{
            // title: 'Employee Individual Report',
            title: 'Employee Rewards',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Rewards',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconUser name="medal" size={22} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={EmployeeAttendanceRewards}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.attendanceReportMain ||
      dataAccess[0]?.attendanceReportMain ? (
        <Drawer.Screen
          name="attendance_reports"
          options={{
            title: 'Attendance Reports',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Attendance Reports',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <Document name="file-text" size={22} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={AttendanceReports}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.inwardMain ||
      dataAccess[0]?.inwardMain ? (
        <Drawer.Screen
          name="inward_tab_root"
          options={{
            title: 'Inward Products',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Inward',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconUser name="box" size={20} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={InwardTabRoot}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.outwardMain ||
      dataAccess[0]?.outwardMain ? (
        <Drawer.Screen
          name="product_outward_list"
          options={{
            title: 'Outward Products',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Outward',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconUser name="box-open" size={20} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={ProductOutwardList}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.expensesMain ||
      dataAccess[0]?.expensesMain ? (
        <Drawer.Screen
          name="expenses"
          options={{
            title: 'Expenses',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Expenses',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <NoteBook name="notebook-edit" size={25} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={ExpensesTabRoot}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.hoardingsMain ||
      dataAccess[0]?.hoardingsMain ? (
        <Drawer.Screen
          name="hoardings_screen"
          options={{
            title: 'Hoardings',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Hoardings',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <NoteBook
                  name="human-male-board-poll"
                  size={25}
                  color={color}
                />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={HoardingsScreenTabRoot}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.servicesMain ||
      dataAccess[0]?.servicesMain ? (
        <Drawer.Screen
          name="services_list"
          options={{
            title: 'Services',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Services',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <Service name="home-repair-service" size={25} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={ServicesList}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.hallMarkMain ||
      dataAccess[0]?.hallMarkMain ? (
        <Drawer.Screen
          name="hallmark_list"
          options={{
            title: 'Hall Mark',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Hall Mark',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <NoteBook name="gold" size={25} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={HallMarkList}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.socialMediaMain ||
      dataAccess[0]?.socialMediaMain ? (
        <Drawer.Screen
          name="socialmedia_list"
          options={{
            title: 'Social Media Promotion',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Social Media Promotion',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <Document name="youtube-square" size={30} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={SocialMediaTabRoot}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.foodAndSnacksMain ||
      dataAccess[0]?.foodAndSnacksMain ? (
        <Drawer.Screen
          name="foodandsnacks_tab"
          options={{
            title: 'Food and snacks',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'Food and snacks',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconSettings name="fast-food" size={25} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={FoodAndSnacksTabRoot}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.wipeDataPermission ||
      dataAccess[0]?.wipeDataPermission ? (
        <Drawer.Screen
          name="delete_screen"
          options={{
            title: 'Wipe Data',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'WipeData',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <NoteBook name="delete-empty" size={30} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={WipeData}
        />
      ) : null}

      {userRole === 'super_admin' ||
      permissionData[0]?.OGcalcMain ||
      dataAccess[0]?.OGcalcMain ? (
        <Drawer.Screen
          name="og_calculator"
          options={{
            title: 'Old Gold Calculator',
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
            drawerLabel: 'OG Calculator',
            drawerIcon: ({color}) => (
              <View style={styles.iconWidth}>
                <IconSettings name="calculator" size={30} color={color} />
              </View>
            ),
            headerRight: color => (
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  props.navigation.navigate('home_screen');
                }}>
                <IconSettings name="home" size={23} color={'#fff'} />
              </TouchableOpacity>
            ),
          }}
          component={OG_CALC}
        />
      ) : null}
    </Drawer.Navigator>
  );
}

function Routes(props) {
  const [role, setRole] = useState();
  const [sessionId, setSessionId] = useState(props?.data);

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setRole(userRole);
  };

  useEffect(() => {
    getUserRole();
  }, []);
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={!sessionId ? 'get_started' : 'drawer_root'}>
        <Stack.Screen
          name="get_started"
          options={{
            headerShown: false,
          }}
          component={GetStartedScreen}
        />
        <Stack.Screen
          name="login"
          options={{
            headerShown: false,
          }}
          component={Login}
        />
        <Stack.Screen
          name="drawer_root"
          options={{
            headerShown: false,
          }}
          component={DrawerRoot}
        />
        <Stack.Screen
          name="forgot_password"
          options={{
            title: 'Forgot Password',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ForgotPassword}
        />
        <Stack.Screen
          name="create_technician"
          options={{
            title: 'Create Technician',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateTechnician}
        />
        <Stack.Screen
          name="technician_list"
          options={{
            title: 'Technician List',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={TechniciansList}
        />
        <Stack.Screen
          name="create_employee"
          options={{
            title: 'Create Employee',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateEmployee}
        />
        <Stack.Screen
          name="create_product_inward"
          options={{
            title: 'Create Product',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateInwardProduct}
        />
        <Stack.Screen
          name="edit_product_inward_billing_details"
          options={{
            title: 'Edit Billing Details',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditInwardProductBillingDetails}
        />
        <Stack.Screen
          name="edit_employee_tab_root"
          options={{
            title: 'Edit Employee Details',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditEmployeeTabRoot}
        />
        <Stack.Screen
          name="edit_technician_tab_root"
          options={{
            title: 'Edit Technician Details',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditTechnicianTabRoot}
        />
        <Stack.Screen
          name="edit_attendance_tab_root"
          options={{
            title: 'Attendance Permissions',

            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditAttendanceTabRoot}
        />
        {/* <Stack.Screen
          name="jewel_making_tab_root"
          options={{
            title: 'Jewel Makings & Repaired',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={JewelMakingTabRoot}
        /> */}
        <Stack.Screen
          name="create_attendance"
          options={{
            title: 'Create Attendance',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateAttendance}
        />
        {/* <Stack.Screen
          name="jewel_making"
          options={{
            title: 'Jewel Making & Repair',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={JewelMaking}
        /> */}
        <Stack.Screen
          name="create_aachari"
          options={{
            title: 'Create Aachari',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateAachari}
        />
        <Stack.Screen
          name="dueDate_screen"
          options={{
            title: 'Due Date',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ServiceDueDate}
        />
        <Stack.Screen
          name="aachari_tab_root"
          options={{
            title: 'Aachari Edit Details',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={AachariTabRoot}
        />
        <Stack.Screen
          name="jewel_status_tab_root"
          options={{
            title: 'Jewel Making Status',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={JewelStatusTabRoot}
        />
        <Stack.Screen
          name="edit_inward_product"
          options={{
            title: 'Edit Inward',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditInwardProduct}
        />
        <Stack.Screen
          name="create_outward_product"
          options={{
            title: 'Create Outward Product',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateOutwardProduct}
        />
        <Stack.Screen
          name="outward_product_report"
          options={{
            title: 'Outward Product History',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={OutwardProductReport}
        />
        <Stack.Screen
          name="edit_online_payment"
          options={{
            title: 'Edit Online Payment',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditOnlinePayment}
        />
        {/* <Stack.Screen
          name="expenses_edit"
          options={{
            title: 'Edit Expenses',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={DailyExpensesTabRoot}
        /> */}
        {/* <Stack.Screen
          name="amc_expenses_tabRoot"
          options={{
            title: 'AMC Expenses',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={AMCExpensesTabRoot}
        /> */}
        <Stack.Screen
          name="employee_attendance_tabRoot"
          options={{
            title: 'Attendance',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={AttandanceTabRoot}
        />
        <Stack.Screen
          name="employee_attendance_individual_tabRoot"
          options={{
            title: 'Employee Report',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EmployeeAttandanceTabRoot}
        />
        <Stack.Screen
          name="expenses_edit"
          options={{
            title: 'Edit Expenses',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={ExpensesEdit}
        />
        {/* <Stack.Screen
          name="daily_expenses_edit"
          options={{
            title: 'Edit Daily Expenses',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={DailyExpensesEdit}
        /> */}
        {/* <Stack.Screen
          name="amc_expenses_edit"
          options={{
            title: 'Edit AMC Expenses',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={AMCExpensesEdit}
        /> */}
        <Stack.Screen
          name="users_create_screen"
          options={{
            title: 'Create User',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={UsersCreate}
        />
        <Stack.Screen
          name="users_edit_screen"
          options={{
            title: 'Edit User',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={UsersEdit}
        />
        <Stack.Screen
          name="master"
          options={{
            title: 'Master',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={Master}
        />
        <Stack.Screen
          name="master_create"
          options={{
            title: 'Create Master',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={MasterCreate}
        />
        <Stack.Screen
          name="edit_master"
          options={{
            title: 'Edit Master',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditMaster}
        />
        <Stack.Screen
          name="inward_billing_tab_root"
          options={{
            title: `Create Inward Billing's`,
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={InwardProductCreateTabRoot}
        />
        <Stack.Screen
          name="specific_expenses_screen"
          options={{
            title: 'Expenses',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={SpecificExpensesList}
        />
        <Stack.Screen
          name="edit_hoardings_bill"
          options={{
            title: 'Edit Hoardings',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditHoardingsBill}
        />
        <Stack.Screen
          name="create_inward_product_billing"
          options={{
            title: 'Create Product Billing',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateInwardProductBilling}
        />
        <Stack.Screen
          name="face_app"
          options={{
            title: 'Attendance',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={FaceApp}
        />
        <Stack.Screen
          name="create_face_attendance"
          options={{
            title: 'Employee Registration',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={FaceRegistration}
        />
        <Stack.Screen
          name="payment_report"
          options={{
            title: 'Payment Reports',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={PaymentReport}
        />
        <Stack.Screen
          name="services_create"
          options={{
            title: 'Create Services',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateServices}
        />
        <Stack.Screen
          name="services_edit"
          options={{
            title: 'Edit Services',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditServices}
        />
        <Stack.Screen
          name="hallmark_create"
          options={{
            title: 'Create Hall Mark',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateHallMark}
        />
        <Stack.Screen
          name="hallmark_edit"
          options={{
            title: 'Edit Hall Mark',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditHallMark}
        />
        <Stack.Screen
          name="socialmedia_create"
          options={{
            title: 'Create Social Media Promotion',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={CreateSocialMedia}
        />
        <Stack.Screen
          name="socialmedia_edit"
          options={{
            title: 'Edit Social Media Promotion',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditSocialMedia}
        />
        <Stack.Screen
          name="fodd_snacks_edit"
          options={{
            title: 'Edit',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={FoodAndSnacksEdit}
        />
        <Stack.Screen
          name="user_edit_attendance"
          options={{
            title: 'Edit',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={EditAttendance}
        />
        <Stack.Screen
          name="admin_edit"
          options={{
            title: 'Admin Edit',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={AdminEdit}
        />
        <Stack.Screen
          name="dealers_hoarding_list"
          options={{
            title: 'Dealers Hoarding History',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={DealersHoardingDetails}
        />
        <Stack.Screen
          name="hoardings_create"
          options={{
            title: 'Create Hoarding',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0D59A9',
            },
            headerTintColor: '#fff',
          }}
          component={HoardingsCreate}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Routes;

const styles = StyleSheet.create({
  iconWidth: {width: 25},
});
