import React, { useState } from 'react';
import LoginForm from '../../components/LoginForm/LoginForm';
import RegisterForm from '../../components/RegisterForm/RegisterForm';
import farmImage from '../../assets/FarmLife.jpg';
import farmRegister from '../../assets/farmRegister.jpg';
import { motion, AnimatePresence } from 'framer-motion';


function Home() {
    const [showRegister, setShowRegister] = useState(false);


    return (
        <div className="flex flex-1 flex-col md:flex-row min-h-full">
            <AnimatePresence mode="wait">
            {!showRegister ? (

                    <motion.div
                        key="register"
                        initial={{ opacity: 0}}
                        animate={{ opacity: 1}}
                        exit={{ opacity: 0}}
                        transition={{ duration: 0.5 }}
                        className="flex-1 flex flex-col justify-start items-center p-8">

                     {/*Left*/}

                    <img
                        src={farmImage}
                        alt="Farm"
                        className="w-full max-w-sm h-auto rounded-lg mb-6 shadow-lg object-contain"
                    />
                    <h2 className="text-3xl font-bold mb-4 text-center">Welcome to Daily Farm</h2>
                    <p className="text-center max-w-lg text-gray-600">
                        Fresh, local, and directly from farmers to your table. Daily Farm is your
                        bridge to quality. We connect you with small, local farms that grow with care —
                        so you can enjoy food that’s not just fresh, but meaningful.
                    </p>

                    </motion.div>
            ) : (
                <motion.div
                            key="login"
                            initial={{ opacity: 0}}
                            animate={{ opacity: 1}}
                            exit={{ opacity: 0}}
                            transition={{ duration: 0.5 }}
                            className="flex-1 flex flex-col justify-start items-center p-8"
                >
                    <img
                        src={farmRegister}
                        alt="Farm"
                        className="w-full max-w-sm h-auto rounded-lg mb-6 shadow-lg object-contain"
                    />
                    <h2 className="text-3xl font-bold mb-4 text-center">Grow Your Farm with Us</h2>
                    <p className="text-center max-w-lg text-gray-600">
                        Join Daily Farm and unlock your personalized farmer profile.
                        Showcase your produce, reach local customers, and boost your sales.
                        It's quick, easy, and helps your farm stand out!
                    </p>
                </motion.div>
            )}

            </AnimatePresence>
           {/*Right*/}
            <div className="flex-1 flex justify-center items-center p-8 rounded-lg">
                {!showRegister ? (
                    <LoginForm onToggle={() => setShowRegister(true)} />
                ) : (
                    <RegisterForm onToggle={() => setShowRegister(false)} />
                )}
            </div>
        </div>
    );
}

export default Home;
