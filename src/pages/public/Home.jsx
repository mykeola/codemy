import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Monitor, Users, Award, BookOpen } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import SectionHeader from '../../components/ui/SectionHeader';
import CourseCard from '../../components/ui/CourseCard';
import api from '../../api/axios';
import SectionHeaderWithIllustrations from '../../components/ui/SectionHeaderWithIllustrations';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
    const [courses, setCourses] = useState([]);

    // Fetch Courses from your Laravel API
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                // If API fails, we use dummy data for design testing
                const response = await api.get('/courses');
                setCourses(response.data.data ? response.data.data.slice(0, 6) : []);
            } catch (err) {
                console.log("Using fallback data");
                setCourses([
                    { id: 1, title: 'Complete React Native Bootcamp', price: 49, image: '' },
                    { id: 2, title: 'Laravel 11 API Masterclass', price: 59, image: '' },
                    { id: 3, title: 'UI/UX Design Fundamentals', price: 39, image: '' },
                ]);
            }
        };
        fetchCourses();
    }, []);

//     return (
//         <div className="font-sans text-slate-600 bg-white">
//             <Navbar />

//             {/* --- HERO SECTION --- */}
//             <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-emerald-50/50 overflow-hidden">
//                 <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                    
//                     {/* Left: Text */}
//                     <motion.div 
//                         initial={{ opacity: 0, x: -50 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.6 }}
//                     >
//                         <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-semibold mb-6">
//                             Grow your skills today
//                         </div>
//                         <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
//                             Unlock Your Potential with <span className="text-emerald-600">Online Learning</span>
//                         </h1>
//                         <p className="text-lg text-slate-500 mb-8 max-w-lg">
//                             Discover a world of knowledge with our expert-led courses. 
//                             Build your career from scratch with real-world projects.
//                         </p>
//                         <div className="flex space-x-4">
//                             <button className="bg-emerald-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-emerald-700 transition shadow-lg shadow-emerald-200">
//                                 Get Started
//                             </button>
//                             <button className="flex items-center space-x-2 px-8 py-3 border border-slate-300 rounded-md font-semibold hover:border-emerald-600 hover:text-emerald-600 transition">
//                                 <Monitor className="w-5 h-5" />
//                                 <span>View Courses</span>
//                             </button>
//                         </div>
//                     </motion.div>

//                     {/* Right: Image (Blob Shape) */}
//                     <motion.div 
//                         initial={{ opacity: 0, scale: 0.8 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         transition={{ duration: 0.6, delay: 0.2 }}
//                         className="relative"
//                     >
//                         <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
//                         <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
//                         <img 
//                             src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
//                             alt="Students learning"
//                             className="relative rounded-2xl shadow-2xl z-10"
//                         />
//                     </motion.div>
//                 </div>
//             </section>



// <SectionHeaderWithIllustrations 
//     subtitle="Start Your Journey"
//     titlePart1="Master Web Development"
//     titlePart2="from Scratch"
//     description="Join thousands of students learning to code and building amazing projects."
//     primaryBtnText="View All Courses"
// />


// {/* <SectionHeaderWithIllustrations /> */}


//             {/* --- FEATURES SECTION --- */}
//             <section className="py-20 bg-white">
//                 <div className="max-w-7xl mx-auto px-4">
//                     <div className="grid md:grid-cols-3 gap-8">
//                         {[
//                             { icon: BookOpen, title: "10k+ Courses", desc: "Explore a vast library of topics." },
//                             { icon: Users, title: "Expert Instructors", desc: "Learn from industry professionals." },
//                             { icon: Award, title: "Lifetime Access", desc: "Learn at your own pace, forever." },
//                         ].map((feature, i) => (
//                             <motion.div 
//                                 key={i}
//                                 initial={{ opacity: 0, y: 20 }}
//                                 whileInView={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: i * 0.2 }}
//                                 className="flex items-start space-x-4 p-6 rounded-xl hover:bg-slate-50 transition-colors"
//                             >
//                                 <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
//                                     <feature.icon size={28} />
//                                 </div>
//                                 <div>
//                                     <h3 className="text-xl font-bold text-slate-800 mb-2">{feature.title}</h3>
//                                     <p className="text-slate-500">{feature.desc}</p>
//                                 </div>
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* --- POPULAR COURSES --- */}
//             <section className="py-20 bg-slate-50">
//                 <div className="max-w-7xl mx-auto px-4">
//                     <SectionHeader title="Popular Courses" subtitle="Explore" />
                    
//                     <div className="grid md:grid-cols-3 gap-8">
//                         {courses.map((course, index) => (
//                             <CourseCard key={course.id} course={course} index={index} />
//                         ))}
//                     </div>

//                     <div className="text-center mt-12">
//                         <button className="inline-flex items-center space-x-2 text-slate-600 font-semibold hover:text-emerald-600 transition">
//                             <span>See All Courses</span>
//                             <ArrowRight size={20} />
//                         </button>
//                     </div>
//                 </div>
//             </section>

//             {/* --- CTA SECTION --- */}
//             <section className="py-20 bg-emerald-600 text-white">
//                 <div className="max-w-4xl mx-auto px-4 text-center">
//                     <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your learning journey?</h2>
//                     <p className="text-emerald-100 text-lg mb-8">
//                         Join 25,000+ students and instructors on the world's best learning platform.
//                     </p>
//                     <button className="bg-white text-emerald-600 px-8 py-3 rounded-md font-bold hover:bg-slate-100 transition shadow-lg">
//                         Register Now
//                     </button>
//                 </div>
//             </section>

//             <Footer />
//         </div>
//     );
// };


return (
    <div className="bg-[#f9fafb] text-slate-900 font-sans selection:bg-indigo-100">
      <Navbar />
      {/* 1. HERO SECTION: Minimalist & High Impact */}
      <section className="relative pt-20 pb-16 px-6 overflow-hidden bg-white">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-6">
            New: AI-Powered Learning Paths
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Master in-demand <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              Tech & Creative skills
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals building their careers through interactive, 
            industry-verified courses and real-world projects.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
              Get Started for Free
            </Link>
            <Link to="/courses" className="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all">
              View All Courses
            </Link>
          </div>
          
          {/* Dashboard Preview Mockup (Global Style) */}
          <div className="mt-20 relative max-w-5xl mx-auto">
             <div className="bg-slate-900 rounded-2xl p-2 shadow-2xl overflow-hidden border border-slate-800">
                <div className="bg-white rounded-xl aspect-video flex items-center justify-center text-slate-200 italic">
                    {/* Placeholder for your platform screenshot */}
                    [Platform Interface Preview]
                <img src={'C:\Users\Mykeola08\Downloads\Cture.png'}/>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR: Logo Marquee Style */}
      <section className="py-12 border-y border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-medium text-slate-400 uppercase tracking-widest mb-8">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
             {/* Replace with your partner/brand SVGs */}
             <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
             <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
             <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
             <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* 3. VALUE PROPS: 3-Column Grid */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for the modern learner</h2>
            <p className="text-slate-600">Everything you need to go from beginner to pro.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Interactive Learning', desc: 'No boring lectures. Learn by doing with hands-on exercises.' },
              { title: 'Industry Certified', desc: 'Earn certificates recognized by top global tech companies.' },
              { title: 'Expert Instruction', desc: 'Courses crafted by veterans with 10+ years of experience.' }
            ].map((prop, i) => (
              <div key={i} className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 transition-colors group">
                <div className="w-12 h-12 bg-indigo-50 rounded-lg mb-6 group-hover:bg-indigo-600 transition-colors"></div>
                <h3 className="text-xl font-bold mb-3">{prop.title}</h3>
                <p className="text-slate-600 leading-relaxed">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURE BENTO BOX: The "Build Real Skills" Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Build a portfolio that <br />
              <span className="text-indigo-600">gets you noticed.</span>
            </h2>
            <ul className="space-y-6">
              {[
                'Real-world project briefs',
                'Peer-to-peer feedback loops',
                'Personalized skill gap analysis',
                'Weekly industry challenges'
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-4 text-lg text-slate-700">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">✓</span>
                  {text}
                </li>
              ))}
            </ul>
            <button className="mt-10 font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-2">
              Explore Learning Paths →
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="h-64 bg-slate-100 rounded-2xl"></div>
             <div className="h-64 mt-8 bg-slate-100 rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIAL VIDEO GRID */}
      <section className="py-24 px-6 bg-[#0f172a] text-white rounded-[3rem] mx-4 my-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
             <div className="max-w-xl">
                <h2 className="text-4xl font-bold mb-4">Don't just take our word for it.</h2>
                <p className="text-slate-400">Join 500,000+ students already advancing their careers.</p>
             </div>
             <div className="text-right">
                <div className="text-4xl font-bold text-indigo-400">4.9/5</div>
                <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Average Rating</div>
             </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((v) => (
               <div key={v} className="aspect-[3/4] bg-slate-800 rounded-2xl overflow-hidden relative group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 opacity-60"></div>
                  <div className="absolute bottom-6 left-6">
                     <div className="font-bold">Student Name {v}</div>
                     <div className="text-sm text-slate-400">Product Designer @ Studio</div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                     </div>
                  </div>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION: The "Invest in yourself" Footer */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto bg-indigo-600 p-12 md:p-20 rounded-[3rem] shadow-2xl shadow-indigo-200">
           <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
             Invest in your agro <br /> career today.
           </h2>
           <Link to="/register" className="inline-block px-10 py-5 bg-white text-indigo-600 rounded-2xl font-black hover:bg-slate-50 transition-all transform hover:scale-105">
              Start Learning Now
           </Link>
           <p className="mt-8 text-indigo-100 text-sm opacity-80">
             Free Courses available. No credit card required.
           </p>
        </div>
      </section>
      <Footer />

    </div>
  );
};

export default Home;