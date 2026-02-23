// Content data structure
const contentData = {
    intro: {
        title: 'Introduction',
        content: `
            <h3>Welcome to SAS Timecard Training</h3>
            <div class="highlight-box warning">
                <h4>⏰ Important Deadline</h4>
                <p><strong>All timecards must be submitted by End of Day (EOD) every Friday.</strong></p>
            </div>
            
            <p>This interactive training will guide you through the essential information you need to accurately track and submit your time as an AWS Security Assurance Services (AWS SAS) Delivery Specialist.</p>
            
            <h4>What You'll Learn</h4>
            <ul>
                <li>Your roles and responsibilities for time tracking</li>
                <li>The difference between billable and non-billable time</li>
                <li>How to categorize productive vs non-productive activities</li>
                <li>The 18 activity categories and when to use each</li>
                <li>Step-by-step instructions for creating self-assignments in Salesforce</li>
                <li>Best practices for accurate time tracking</li>
            </ul>
            
            <div class="highlight-box success">
                <h4>Why Accurate Time Tracking Matters</h4>
                <p>Accurate time tracking is essential for:</p>
                <ul>
                    <li>Proper client billing and revenue recognition</li>
                    <li>Resource planning and capacity management</li>
                    <li>Performance metrics and business insights</li>
                    <li>Compliance with company policies and regulations</li>
                </ul>
            </div>
            
            <p><strong>Navigate through the sections using the buttons above, and test your knowledge at the end!</strong></p>
        `
    },
    roles: {
        title: 'Roles & Responsibilities',
        content: `
            <h3>Roles & Responsibilities</h3>
            
            <div class="role-card">
                <h4>👤 Delivery Specialist Responsibilities</h4>
                <ul>
                    <li><strong>Daily Time Tracking:</strong> Log your time daily in Salesforce to ensure accuracy</li>
                    <li><strong>Weekly Submission:</strong> Submit your timecard by EOD every Friday</li>
                    <li><strong>Accurate Categorization:</strong> Select the appropriate activity category for each time entry</li>
                    <li><strong>Self-Assignment Creation:</strong> Create self-assignments for non-billable activities when needed</li>
                    <li><strong>Communication:</strong> Notify your manager of any issues or questions about time tracking</li>
                    <li><strong>Compliance:</strong> Follow all time tracking policies and guidelines</li>
                </ul>
            </div>
            
            <div class="role-card">
                <h4>👔 Manager Responsibilities</h4>
                <ul>
                    <li><strong>Review & Approval:</strong> Review and approve all delivery specialist timecards weekly</li>
                    <li><strong>Accuracy Verification:</strong> Ensure time entries are accurate and properly categorized</li>
                    <li><strong>Resource Planning:</strong> Use timecard data for capacity planning and resource allocation</li>
                    <li><strong>Policy Enforcement:</strong> Ensure team members follow time tracking policies</li>
                    <li><strong>Support & Guidance:</strong> Provide guidance to delivery specialists on proper time tracking</li>
                    <li><strong>Exception Handling:</strong> Address any timecard issues or discrepancies promptly</li>
                </ul>
            </div>
            
            <div class="highlight-box">
                <h4>🤝 Shared Accountability</h4>
                <p>Both delivery specialists and managers share responsibility for maintaining accurate, timely, and compliant time tracking records. Open communication and regular reviews are essential for success.</p>
            </div>
        `
    },
    billable: {
        title: 'Billable Time',
        content: `
            <h3>Understanding Billable Time</h3>
            
            <div class="highlight-box success">
                <h4>📊 Fundamental Principle</h4>
                <p><strong>Time is billable if it directly supports a customer engagement or project that generates revenue for AWS SAS.</strong></p>
            </div>
            
            <h4>Billable Time Examples</h4>
            <div class="role-card">
                <ul>
                    <li><strong>Client Meetings:</strong> Scheduled meetings with customers to discuss projects, requirements, or deliverables</li>
                    <li><strong>Assessment Work:</strong> Conducting security assessments, compliance reviews, or audits for clients</li>
                    <li><strong>Deliverable Creation:</strong> Creating reports, documentation, or other client deliverables</li>
                    <li><strong>Client Communication:</strong> Email correspondence, calls, or messages directly related to client work</li>
                    <li><strong>Project Planning:</strong> Planning activities directly tied to a specific client engagement</li>
                    <li><strong>Technical Implementation:</strong> Hands-on work implementing solutions for clients</li>
                    <li><strong>Client Training:</strong> Delivering training sessions to client personnel</li>
                </ul>
            </div>
            
            <h4>Non-Billable Time Examples</h4>
            <div class="role-card">
                <ul>
                    <li><strong>Internal Meetings:</strong> Team meetings, all-hands, or internal planning sessions</li>
                    <li><strong>Professional Development:</strong> Training, certifications, or skill development</li>
                    <li><strong>Administrative Tasks:</strong> Timecards, expense reports, internal documentation</li>
                    <li><strong>Business Development:</strong> Pre-sales activities, proposal writing, or prospecting</li>
                    <li><strong>Internal Projects:</strong> Tool development, process improvement, or internal initiatives</li>
                    <li><strong>Time Off:</strong> PTO, holidays, sick leave</li>
                </ul>
            </div>
            
            <div class="highlight-box warning">
                <h4>⚠️ When in Doubt</h4>
                <p>If you're unsure whether time should be billable or non-billable, ask yourself: "Is this work directly generating value for a paying customer?" If the answer is no, it's likely non-billable. When uncertain, consult your manager.</p>
            </div>
        `
    },
    productive: {
        title: 'Productive vs Non-Productive',
        content: `
            <h3>Productive vs Non-Productive Time</h3>
            
            <div class="highlight-box">
                <h4>📈 What is Productive Time?</h4>
                <p><strong>Productive time</strong> is time spent on activities that directly contribute to business objectives, whether billable or non-billable. This includes client work, business development, training, and other value-adding activities.</p>
            </div>
            
            <div class="highlight-box">
                <h4>📉 What is Non-Productive Time?</h4>
                <p><strong>Non-productive time</strong> is time away from work or time that doesn't contribute to business objectives. This primarily includes time off, holidays, and sick leave.</p>
            </div>
            
            <h4>Productive Time Categories</h4>
            <div class="role-card">
                <h4><span class="badge productive">Productive</span> <span class="badge billable">Billable</span></h4>
                <ul>
                    <li>Client meetings and workshops</li>
                    <li>Assessment and audit work</li>
                    <li>Deliverable creation for clients</li>
                    <li>Client-facing technical work</li>
                    <li>Project management for client engagements</li>
                </ul>
            </div>
            
            <div class="role-card">
                <h4><span class="badge productive">Productive</span> <span class="badge non-billable">Non-Billable</span></h4>
                <ul>
                    <li>Business development and pre-sales</li>
                    <li>Internal training and certifications</li>
                    <li>Team meetings and planning</li>
                    <li>Administrative tasks (timecards, expenses)</li>
                    <li>Internal tool development</li>
                    <li>Process improvement initiatives</li>
                </ul>
            </div>
            
            <div class="role-card">
                <h4><span class="badge non-productive">Non-Productive</span></h4>
                <ul>
                    <li>Paid Time Off (PTO)</li>
                    <li>Company holidays</li>
                    <li>Sick leave</li>
                    <li>Bereavement leave</li>
                    <li>Jury duty</li>
                </ul>
            </div>
            
            <div class="highlight-box success">
                <h4>💡 Key Insight</h4>
                <p>Most of your time should be productive. The goal is to maximize productive time (both billable and non-billable) while accurately tracking non-productive time for leave management and planning purposes.</p>
            </div>
        `
    },
    categories: {
        title: 'Activity Categories',
        content: `
            <h3>18 Activity Categories</h3>
            
            <p>Use the search box below to quickly find the right activity category for your work:</p>
            
            <div class="activity-table-container">
                <input type="text" id="activitySearch" class="search-box" placeholder="🔍 Search activity categories...">
                
                <table id="activityTable">
                    <thead>
                        <tr>
                            <th>Activity Category</th>
                            <th>Type</th>
                            <th>Description & When to Use</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Client Delivery</strong></td>
                            <td><span class="badge billable">Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Direct client-facing work including assessments, audits, consulting, and implementation. Use for any hands-on work delivering services to customers.</td>
                        </tr>
                        <tr>
                            <td><strong>Client Meetings</strong></td>
                            <td><span class="badge billable">Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Scheduled meetings with clients including kickoffs, status updates, reviews, and workshops. Use for any synchronous client interaction.</td>
                        </tr>
                        <tr>
                            <td><strong>Deliverable Creation</strong></td>
                            <td><span class="badge billable">Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Creating client deliverables such as reports, documentation, presentations, or technical artifacts. Use when producing tangible outputs for clients.</td>
                        </tr>
                        <tr>
                            <td><strong>Project Management</strong></td>
                            <td><span class="badge billable">Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Managing client projects including planning, coordination, tracking, and stakeholder management. Use for project oversight activities.</td>
                        </tr>
                        <tr>
                            <td><strong>Business Development</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Pre-sales activities including prospecting, proposal writing, demos, and opportunity qualification. Use for activities aimed at winning new business.</td>
                        </tr>
                        <tr>
                            <td><strong>Training & Development</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Professional development including courses, certifications, conferences, and skill-building. Use for learning activities that enhance your capabilities.</td>
                        </tr>
                        <tr>
                            <td><strong>Internal Meetings</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Team meetings, all-hands, planning sessions, and internal discussions. Use for any internal synchronous collaboration.</td>
                        </tr>
                        <tr>
                            <td><strong>Administrative</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Administrative tasks including timecards, expense reports, HR activities, and compliance tasks. Use for required operational activities.</td>
                        </tr>
                        <tr>
                            <td><strong>Tool Development</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Building internal tools, automation, or capabilities that benefit the team or organization. Use for technical development of internal assets.</td>
                        </tr>
                        <tr>
                            <td><strong>Process Improvement</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Improving internal processes, workflows, or methodologies. Use for initiatives that enhance operational efficiency.</td>
                        </tr>
                        <tr>
                            <td><strong>Knowledge Management</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Creating or updating internal documentation, wikis, playbooks, or knowledge bases. Use for internal knowledge sharing activities.</td>
                        </tr>
                        <tr>
                            <td><strong>Mentoring & Coaching</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Mentoring team members, providing coaching, or supporting colleague development. Use for internal people development activities.</td>
                        </tr>
                        <tr>
                            <td><strong>Recruiting</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Interviewing candidates, reviewing resumes, or participating in hiring activities. Use for talent acquisition efforts.</td>
                        </tr>
                        <tr>
                            <td><strong>Marketing & Events</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Participating in marketing activities, conferences, webinars, or events. Use for external visibility and brand-building activities.</td>
                        </tr>
                        <tr>
                            <td><strong>Research</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge productive">Productive</span></td>
                            <td>Researching new technologies, frameworks, or industry trends. Use for exploratory learning that benefits future work.</td>
                        </tr>
                        <tr>
                            <td><strong>PTO</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge non-productive">Non-Productive</span></td>
                            <td>Paid Time Off for vacation, personal days, or planned leave. Use for approved time away from work.</td>
                        </tr>
                        <tr>
                            <td><strong>Holiday</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge non-productive">Non-Productive</span></td>
                            <td>Company-recognized holidays. Use for official company holidays when not working.</td>
                        </tr>
                        <tr>
                            <td><strong>Sick Leave</strong></td>
                            <td><span class="badge non-billable">Non-Billable</span> <span class="badge non-productive">Non-Productive</span></td>
                            <td>Time away due to illness or medical appointments. Use when unable to work due to health reasons.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="highlight-box">
                <h4>💡 Pro Tip</h4>
                <p>When selecting a category, think about: (1) Who benefits from this work? (2) Is it generating revenue? (3) Is it contributing to business objectives? This will help you choose the right category.</p>
            </div>
        `
    },
    howto: {
        title: 'How to Create Assignments',
        content: `
            <h3>Creating Self-Assignments in Salesforce</h3>
            
            <div class="highlight-box warning">
                <h4>⚠️ When Do You Need a Self-Assignment?</h4>
                <p>You need to create a self-assignment when logging <strong>non-billable time</strong> that doesn't have an existing project or assignment in Salesforce. This includes activities like training, internal meetings, administrative work, and PTO.</p>
            </div>
            
            <h4>Step-by-Step Instructions</h4>
            <ol class="step-list">
                <li>
                    <strong>Log into Salesforce</strong><br>
                    Navigate to your Salesforce instance and ensure you're in the correct view for time tracking.
                </li>
                <li>
                    <strong>Navigate to Assignments</strong><br>
                    Go to the "Assignments" tab or section where you manage your work assignments.
                </li>
                <li>
                    <strong>Click "New Assignment"</strong><br>
                    Look for the button or link to create a new assignment (usually labeled "New" or "Create Assignment").
                </li>
                <li>
                    <strong>Select Assignment Type</strong><br>
                    Choose "Self-Assignment" or "Non-Billable" as the assignment type.
                </li>
                <li>
                    <strong>Fill in Required Fields</strong><br>
                    Complete all required fields including:
                    <ul>
                        <li><strong>Assignment Name:</strong> Descriptive name (e.g., "Q1 2025 Training", "Administrative Tasks")</li>
                        <li><strong>Activity Category:</strong> Select from the 18 categories (e.g., "Training & Development", "Administrative")</li>
                        <li><strong>Start Date:</strong> When you'll begin logging time to this assignment</li>
                        <li><strong>End Date:</strong> When you expect to stop using this assignment</li>
                        <li><strong>Description:</strong> Brief explanation of what this assignment covers</li>
                    </ul>
                </li>
                <li>
                    <strong>Set Resource Planning</strong><br>
                    If required, indicate expected hours per week or month for resource planning purposes.
                </li>
                <li>
                    <strong>Review and Save</strong><br>
                    Double-check all information is accurate, then click "Save" to create the assignment.
                </li>
                <li>
                    <strong>Verify Assignment Appears</strong><br>
                    Confirm the new assignment appears in your list of available assignments for time tracking.
                </li>
                <li>
                    <strong>Begin Logging Time</strong><br>
                    You can now select this assignment when logging your non-billable time in your timecard.
                </li>
            </ol>
            
            <div class="highlight-box success">
                <h4>✅ Best Practices</h4>
                <ul>
                    <li><strong>Create assignments proactively:</strong> Set up assignments before you need them to avoid delays</li>
                    <li><strong>Use clear naming:</strong> Make assignment names descriptive so they're easy to find later</li>
                    <li><strong>Set realistic dates:</strong> Use appropriate start and end dates to keep your assignment list clean</li>
                    <li><strong>Reuse when possible:</strong> Check if an existing assignment fits before creating a new one</li>
                    <li><strong>Update as needed:</strong> Modify assignment details if your plans change</li>
                </ul>
            </div>
            
            <div class="highlight-box">
                <h4>📋 Common Self-Assignment Examples</h4>
                <ul>
                    <li><strong>"Professional Development Q1 2025"</strong> - For training and certifications</li>
                    <li><strong>"Administrative Tasks"</strong> - For timecards, expenses, and admin work</li>
                    <li><strong>"Internal Team Meetings"</strong> - For recurring team meetings</li>
                    <li><strong>"PTO 2025"</strong> - For tracking paid time off</li>
                    <li><strong>"Tool Development - Internal"</strong> - For building internal tools</li>
                </ul>
            </div>
        `
    },
    quiz: {
        title: 'Test Your Knowledge',
        content: `
            <h3>Test Your Knowledge</h3>
            
            <p>Complete this quiz to test your understanding of SAS timecard policies and procedures. Select the best answer for each question.</p>
            
            <div class="quiz-container" id="quizContainer">
                <!-- Quiz questions will be dynamically generated -->
            </div>
            
            <button class="submit-quiz-btn" id="submitQuiz" style="display: none;">Submit Quiz</button>
            
            <div class="quiz-results" id="quizResults" style="display: none;">
                <!-- Results will be displayed here -->
            </div>
        `
    }
};

// Quiz questions
const quizQuestions = [
    {
        question: "When must you submit your timecard each week?",
        options: [
            "End of day Monday",
            "End of day Friday",
            "Beginning of the following week",
            "Anytime before the 15th of the month"
        ],
        correct: 1,
        explanation: "Timecards must be submitted by End of Day (EOD) every Friday."
    },
    {
        question: "Which of the following is considered billable time?",
        options: [
            "Internal team meeting",
            "Client assessment work",
            "Professional development training",
            "Administrative tasks"
        ],
        correct: 1,
        explanation: "Client assessment work is billable because it directly supports a customer engagement that generates revenue."
    },
