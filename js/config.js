// Firebase ayarı. apiKey gizli bir şifre değildir; korumayı firestore.rules sağlar.
const FB={apiKey:'AIzaSyB1AQmogspsonnbTx_sx5tgA_4GIxWa_8Q',authDomain:'adana-55749.firebaseapp.com',projectId:'adana-55749',appId:'1:622059188633:web:050230c2f4ed3bdb62a308'};
// Test modu: github.io dışında açılınca canlı masaya bağlanmaz, kayıtlar yalnızca o tarayıcıda durur.
const TEST=!location.hostname.endsWith('.github.io');
const LS=TEST?'test-masa':'masa';
