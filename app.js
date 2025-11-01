const { useState } = React;
const CheckCircle2 = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>;
const Circle = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"/></svg>;
const Clock = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"/><path d="M12 6v6l4 2" strokeWidth="2"/></svg>;
const Calendar = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2"/><line x1="16" y1="2" x2="16" y2="6" strokeWidth="2"/><line x1="8" y1="2" x2="8" y2="6" strokeWidth="2"/><line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/></svg>;
const Target = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"/><circle cx="12" cy="12" r="6" strokeWidth="2"/><circle cx="12" cy="12" r="2" strokeWidth="2"/></svg>;
const TrendingUp = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" strokeWidth="2"/><polyline points="17 6 23 6 23 12" strokeWidth="2"/></svg>;

const ActionPlanTracker = () => {
  const [tasks, setTasks] = useState([
    // PHASE 1: LinkedIn Profile Optimization (Week 1: Nov 2-8)
    {
      id: 1,
      phase: "LinkedIn Profile",
      task: "Update headline to 'Google Certified Data Analyst | Performance Marketing Pro | Co-founder @ Marketix Lab'",
      timeEstimate: "15 min",
      priority: "Critical",
      deadline: "Nov 2",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 2,
      phase: "LinkedIn Profile",
      task: "Rewrite About section with results-focused summary (include 30% growth, certifications)",
      timeEstimate: "30 min",
      priority: "Critical",
      deadline: "Nov 2",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 3,
      phase: "LinkedIn Profile",
      task: "Add all certifications with credential IDs and verification links",
      timeEstimate: "20 min",
      priority: "Critical",
      deadline: "Nov 2",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 4,
      phase: "LinkedIn Profile",
      task: "Upload professional photo (if not already done)",
      timeEstimate: "15 min",
      priority: "High",
      deadline: "Nov 2",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 5,
      phase: "LinkedIn Profile",
      task: "Add cover photo/banner (design with Canva)",
      timeEstimate: "30 min",
      priority: "Medium",
      deadline: "Nov 3",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 6,
      phase: "LinkedIn Profile",
      task: "Update work experience with quantified achievements",
      timeEstimate: "45 min",
      priority: "Critical",
      deadline: "Nov 2",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 7,
      phase: "LinkedIn Profile",
      task: "Add skills: R, SQL, Tableau, Google Ads, SEO, Data Visualization",
      timeEstimate: "10 min",
      priority: "High",
      deadline: "Nov 2",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 8,
      phase: "LinkedIn Profile",
      task: "Request recommendation from PT Pindad supervisor",
      timeEstimate: "15 min",
      priority: "High",
      deadline: "Nov 3",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 9,
      phase: "LinkedIn Profile",
      task: "Request recommendations from 2 Marketix Lab clients/colleagues",
      timeEstimate: "20 min",
      priority: "Medium",
      deadline: "Nov 4",
      status: "pending",
      category: "linkedin"
    },
    {
      id: 10,
      phase: "LinkedIn Profile",
      task: "Create post announcing Google certifications achievement",
      timeEstimate: "20 min",
      priority: "High",
      deadline: "Nov 3",
      status: "pending",
      category: "linkedin"
    },
    
    // PHASE 2: Case Studies (Week 1-2: Nov 2-15)
    {
      id: 11,
      phase: "Case Studies",
      task: "Case Study #1: Select best Marketix Lab client campaign",
      timeEstimate: "30 min",
      priority: "Critical",
      deadline: "Nov 3",
      status: "pending",
      category: "casestudy"
    },
    {
      id: 12,
      phase: "Case Studies",
      task: "Case Study #1: Gather data (before/after metrics, screenshots, results)",
      timeEstimate: "1 hour",
      priority: "Critical",
      deadline: "Nov 4",
      status: "pending",
      category: "casestudy"
    },
    {
      id: 13,
      phase: "Case Studies",
      task: "Case Study #1: Write case study (Problem/Solution/Results format)",
      timeEstimate: "2 hours",
      priority: "Critical",
      deadline: "Nov 5",
      status: "pending",
      category: "casestudy"
    },
    {
      id: 14,
      phase: "Case Studies",
      task: "Case Study #1: Create data visualizations in Tableau/Excel",
      timeEstimate: "1.5 hours",
      priority: "High",
      deadline: "Nov 6",
      status: "pending",
      category: "casestudy"
    },
    {
      id: 15,
      phase: "Case Studies",
      task: "Case Study #2: Select second campaign (different service/client)",
      timeEstimate: "30 min",
      priority: "High",
      deadline: "Nov 7",
      status: "pending",
      category: "casestudy"
    },
    {
      id: 16,
      phase: "Case Studies",
      task: "Case Study #2: Gather data and write case study",
      timeEstimate: "2.5 hours",
      priority: "High",
      deadline: "Nov 10",
      status: "pending",
      category: "casestudy"
    },
    {
      id: 17,
      phase: "Case Studies",
      task: "Case Study #3: PT Pindad export analysis project",
      timeEstimate: "3 hours",
      priority: "Medium",
      deadline: "Nov 13",
      status: "pending",
      category: "casestudy"
    },
    {
      id: 18,
      phase: "Case Studies",
      task: "Get client testimonial/approval for Case Study #1",
      timeEstimate: "30 min",
      priority: "High",
      deadline: "Nov 6",
      status: "pending",
      category: "casestudy"
    },
    
    // PHASE 3: Portfolio Website (Week 2-3: Nov 9-22)
    {
      id: 19,
      phase: "Portfolio Website",
      task: "Choose platform (Wix/Webflow/WordPress/Custom HTML)",
      timeEstimate: "30 min",
      priority: "Critical",
      deadline: "Nov 9",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 20,
      phase: "Portfolio Website",
      task: "Purchase domain name (tislamkanon.com or similar)",
      timeEstimate: "30 min",
      priority: "High",
      deadline: "Nov 9",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 21,
      phase: "Portfolio Website",
      task: "Design homepage with hero section (photo + headline)",
      timeEstimate: "2 hours",
      priority: "Critical",
      deadline: "Nov 10",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 22,
      phase: "Portfolio Website",
      task: "Create About page (bio, journey, skills, certifications)",
      timeEstimate: "1.5 hours",
      priority: "High",
      deadline: "Nov 11",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 23,
      phase: "Portfolio Website",
      task: "Build Case Studies page and upload 3 case studies",
      timeEstimate: "3 hours",
      priority: "Critical",
      deadline: "Nov 15",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 24,
      phase: "Portfolio Website",
      task: "Create Certifications page with badges and verification links",
      timeEstimate: "1 hour",
      priority: "High",
      deadline: "Nov 12",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 25,
      phase: "Portfolio Website",
      task: "Add Contact page with form and social links",
      timeEstimate: "1 hour",
      priority: "Medium",
      deadline: "Nov 16",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 26,
      phase: "Portfolio Website",
      task: "Set up Google Analytics on portfolio site",
      timeEstimate: "30 min",
      priority: "Medium",
      deadline: "Nov 17",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 27,
      phase: "Portfolio Website",
      task: "Test website on mobile and desktop",
      timeEstimate: "45 min",
      priority: "High",
      deadline: "Nov 18",
      status: "pending",
      category: "portfolio"
    },
    {
      id: 28,
      phase: "Portfolio Website",
      task: "Launch website and add URL to LinkedIn/CV",
      timeEstimate: "30 min",
      priority: "Critical",
      deadline: "Nov 20",
      status: "pending",
      category: "portfolio"
    },
    
    // BONUS: Additional High-Impact Tasks
    {
      id: 29,
      phase: "Bonus Tasks",
      task: "Create 2-3 data analysis projects on GitHub",
      timeEstimate: "5 hours",
      priority: "Medium",
      deadline: "Nov 25",
      status: "pending",
      category: "bonus"
    },
    {
      id: 30,
      phase: "Bonus Tasks",
      task: "Write 2-3 blog posts on portfolio site (marketing/data insights)",
      timeEstimate: "4 hours",
      priority: "Low",
      deadline: "Nov 30",
      status: "pending",
      category: "bonus"
    }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id 
        ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
        : task
    ));
  };

  const getProgress = (category) => {
    const categoryTasks = tasks.filter(t => t.category === category);
    const completed = categoryTasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / categoryTasks.length) * 100);
  };

  const getTotalProgress = () => {
    const completed = tasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / tasks.length) * 100);
  };

  const getTotalTime = (category) => {
    const categoryTasks = tasks.filter(t => t.category === category);
    let totalMinutes = 0;
    categoryTasks.forEach(task => {
      const time = task.timeEstimate;
      if (time.includes('hour')) {
        const hours = parseFloat(time);
        totalMinutes += hours * 60;
      } else {
        totalMinutes += parseInt(time);
      }
    });
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'High': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Medium': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const categories = [
    { id: 'linkedin', name: 'LinkedIn Profile', icon: '💼', color: 'bg-blue-500' },
    { id: 'casestudy', name: 'Case Studies', icon: '📊', color: 'bg-green-500' },
    { id: 'portfolio', name: 'Portfolio Website', icon: '🌐', color: 'bg-purple-500' },
    { id: 'bonus', name: 'Bonus Tasks', icon: '⭐', color: 'bg-yellow-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Career Action Plan 🚀
              </h1>
              <p className="text-gray-600">Transform your profile and land your dream job</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-indigo-600">{getTotalProgress()}%</div>
              <div className="text-sm text-gray-500">Complete</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-500"
              style={{ width: `${getTotalProgress()}%` }}
            />
          </div>
        </div>

        {/* Category Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {categories.map(cat => (
            <div key={cat.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{cat.icon}</span>
                <div className={`${cat.color} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                  {getProgress(cat.id)}%
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{cat.name}</h3>
              <div className="flex items-center text-sm text-gray-500">
                <Clock />
                <span className="ml-1">{getTotalTime(cat.id)} total</span>
              </div>
              <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`${cat.color} h-full rounded-full transition-all duration-500`}
                  style={{ width: `${getProgress(cat.id)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Tasks by Category */}
        {categories.map(cat => {
          const categoryTasks = tasks.filter(t => t.category === cat.id);
          return (
            <div key={cat.id} className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <span className="text-3xl mr-3">{cat.icon}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{cat.name}</h2>
                    <p className="text-sm text-gray-500">
                      {categoryTasks.filter(t => t.status === 'completed').length} of {categoryTasks.length} completed
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`${cat.color} text-white px-4 py-2 rounded-lg font-bold`}>
                    {getTotalTime(cat.id)}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Total time</p>
                </div>
              </div>

              <div className="space-y-3">
                {categoryTasks.map(task => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      task.status === 'completed'
                        ? 'bg-green-50 border-green-200 opacity-75'
                        : 'bg-white border-gray-200 hover:border-indigo-300 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {task.status === 'completed' ? <CheckCircle2 /> : <Circle />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <p className={`font-medium ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                            {task.task}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className={`text-xs px-2 py-1 rounded-md border ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-700 flex items-center">
                            <Clock />
                            <span className="ml-1">{task.timeEstimate}</span>
                          </span>
                          <span className="text-xs px-2 py-1 rounded-md bg-indigo-100 text-indigo-700 flex items-center">
                            <Calendar />
                            <span className="ml-1">{task.deadline}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Timeline Summary */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Target />
            <span className="ml-3">3-Week Timeline to Success</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-20 rounded-xl p-5 backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">Week 1</div>
              <div className="text-sm mb-3 opacity-90">Nov 2-8, 2025</div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Complete LinkedIn optimization</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Create first 2 case studies</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Choose portfolio platform</span>
                </li>
              </ul>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-5 backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">Week 2</div>
              <div className="text-sm mb-3 opacity-90">Nov 9-15, 2025</div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Finish all 3 case studies</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Build portfolio website structure</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Upload content to portfolio</span>
                </li>
              </ul>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-5 backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">Week 3</div>
              <div className="text-sm mb-3 opacity-90">Nov 16-22, 2025</div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Launch portfolio website</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Start applying to jobs</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Begin bonus tasks (optional)</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 p-4 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm">
            <div className="flex items-center text-lg font-semibold mb-2">
              <TrendingUp />
              <span className="ml-2">Expected Outcome</span>
            </div>
            <p className="text-sm opacity-90">
              By Nov 22: Professional LinkedIn + 3 case studies + Live portfolio website = Ready to land IDR 7.5M-10M/month jobs! 🎯
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

ReactDOM.render(<ActionPlanTracker />, document.getElementById('root'));