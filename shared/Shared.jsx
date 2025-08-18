import {doc, getDoc, setDoc} from "firebase/firestore"
import {db} from './../configs/FirebaseConfig'


export const GetCartList=async(user)=>{
    const docSnap= await getDoc(doc(db, 'UsersCart',user?.primaryEmailAddress?.emailAddress))
    if(docSnap?.exists())
    {
        return docSnap.data();
    }
    else{
        await setDoc(doc(db,'UsersCart',user?.primaryEmailAddress?.emailAddress),{
            email:user?.primaryEmailAddress?.emailAddress,
        cart:[]
        })
        
    }
}

export default{
    GetCartList
}