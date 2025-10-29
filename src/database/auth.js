import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';



export const registerUser = async(email,password)=>{
     
     try{
        const auth = getAuth()
      const usercredential = await createUserWithEmailAndPassword(auth,email,password);
     await  usercredential.user.sendEmailVerification()
   
      return usercredential.user         
        
     } catch(err){
          throw new Error(err)   
     }

}

export const resetPassword = async(email)=>{
      const auth = getAuth()
      try{
           await sendPasswordResetEmail(auth,email)
      }catch(err){
           throw new Error(err)

      }
}


export const SignInUser = async(email,password)=>{
     const auth = getAuth()
     try{
        const usercredential =  await signInWithEmailAndPassword(auth,email,password)
         console.log(usercredential)
        return {user: usercredential.user,EmailVerified: usercredential.user.emailVerified}

     }  catch(err){
           throw new Error(err)
     }

}

export const logoutUser = async()=>{
       const auth = getAuth()
       try{
           await signOut(auth)  

       }catch(err){ 
          throw new Error(err.message)
       }
} 


