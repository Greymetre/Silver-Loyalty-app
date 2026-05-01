import { Dimensions } from "react-native";
import { API_URL } from "../services/api_helper"

export const fonts = {
    InterBlack: 'Inter-Black',
    InterBold: 'Inter-Bold',
    InterExBold: 'Inter-ExtraBold',
    InterExLight: 'Inter-ExtraLight',
    InterLight: 'Inter-Light',
    InterMedium: 'Inter-Medium',
    InterRegular: 'Inter-Regular',
    InterSemiB: 'Inter-SemiBold',
    InterThin: 'Inter-Thin',
    PoppinsBold: 'Poppins-Bold',
    PoppinsMedium: 'Poppins-Medium',
    PoppinsRegular: 'Poppins-Regular',
}


export function mediaImage(url: any) {
    return `${API_URL}/public/uploads/${url}`
}



export const {width, height} = Dimensions.get('window');


export const formatDateTime = (dateTime:any) => {
    if (!dateTime) return '';
    const [datePart, timePart] = dateTime.split(" ");
    if (!datePart || !timePart) return dateTime;
  
    const [day, month, year] = datePart.split("-");
    const [hours, minutes] = timePart.split(":");
  
    const date = new Date(year, month - 1, day, hours, minutes);
  
    const formattedDate = new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(date);
  
    const formattedTime = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  
    return `${formattedDate}, ${formattedTime}`;
  };
  
 
  