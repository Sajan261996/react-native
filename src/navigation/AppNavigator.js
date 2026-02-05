import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useStore } from "../store/userStore";

// Auth / Landing
import ForgetPassword from "../pages/ForgetPassword";
import Login from "../pages/Login";
import OTP from "../pages/OTP";
import Signup from "../pages/Signup";
import Splash from "../pages/Splash";

// Core
import Home from "../pages/Home";
import ProductDetail from "../pages/ProductDetail";
import ServiceType from "../pages/ServiceType";
import ShopDetail from "../pages/ShopDetail";

// Advanced
import Address from '../pages/Address';
import ArrivalCheckIn from "../pages/ArrivalCheckIn";
import BookingConfirmation from "../pages/BookingConfirmation";
import BookingProcessing from "../pages/BookingProcessing";
import BookingsHistory from "../pages/BookingsHistory";
import DelayReason from "../pages/DelayReason";
import LiveQueue from "../pages/LiveQueue";
import Order from '../pages/Order';
import Payment from "../pages/Payment";
import Profile from "../pages/Profile";
import ServiceSelection from "../pages/ServiceSelection";
import ShiftSlot from "../pages/ShiftSlot";
import StaffSelection from "../pages/StaffSelection";
import StylePreview from "../pages/StylePreview";
import TimeSlot from "../pages/TimeSlot";

// Errors
import BookingFailed from "../pages/BookingFailed";
import NetworkError from "../pages/NetworkError";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const isSplashDone = useStore(state => state.isSplashDone);
  const serviceType = useStore(state => state.serviceType);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 🌊 SPLASH */}
      {!isSplashDone && <Stack.Screen name="Splash" component={Splash} />}

      {/* 🏠 AFTER SPLASH */}
      {isSplashDone && (
        <>
          {/* DEFAULT HOME */}
          <Stack.Screen name="Home" component={Home} />

          {/* ALWAYS REGISTER DETAIL SCREENS */}
          <Stack.Screen name="ShopDetail" component={ShopDetail} />
          <Stack.Screen name="ProductDetail" component={ProductDetail} />

          {/* AUTH SCREENS */}
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Signup" component={Signup} />
          <Stack.Screen name="OTP" component={OTP} />
          <Stack.Screen name="ForgetPassword" component={ForgetPassword} />

          {/* SERVICE TYPE SELECTION */}
          {!serviceType && <Stack.Screen name="ServiceType" component={ServiceType} />}

          {/* MAIN APP FLOW */}
          <>
            <Stack.Screen name="StylePreview" component={StylePreview} />
            <Stack.Screen name="ServiceSelection" component={ServiceSelection} />
            <Stack.Screen name="StaffSelection" component={StaffSelection} />
            <Stack.Screen name="TimeSlot" component={TimeSlot} />
            <Stack.Screen name="BookingConfirmation" component={BookingConfirmation} />
            <Stack.Screen name="BookingProcessing" component={BookingProcessing} />
            <Stack.Screen name="LiveQueue" component={LiveQueue} />
            <Stack.Screen name="ArrivalCheckIn" component={ArrivalCheckIn} />
            <Stack.Screen name="ShiftSlot" component={ShiftSlot} />
            <Stack.Screen name="DelayReason" component={DelayReason} />
            <Stack.Screen name="BookingsHistory" component={BookingsHistory} />
            <Stack.Screen name="Profile" component={Profile} />
            <Stack.Screen name="NetworkError" component={NetworkError} />
            <Stack.Screen name="BookingFailed" component={BookingFailed} />
            <Stack.Screen name="Payment" component={Payment}/>

            {/* ✅ Always register Address & Order */}
            <Stack.Screen name="Address" component={Address} />
            <Stack.Screen name="Order" component={Order} />
          </>
        </>
      )}
    </Stack.Navigator>
  );
}
