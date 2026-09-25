# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 16: Test Team Organization

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 528–550 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.528 -->

#### Test Team Organization
- In the end, all business operations can be reduced to three words: people, product, and profits. Unless you've got a good team, you can't do much with the other two.
- — Lee Iacocca

#### TEST GROUPS
There are many ways in which test teams can be organized. There are no right or wrong ways to organize test teams. The structure one chooses will affect productivity, quality, customer satisfaction, employee morale, and budget. As we know, testing is a distributed activity, distributed in time and space, conducted in different phases of a software development life cycle. The different, broad kinds of testing are unit testing, integration testing, system testing, and acceptance testing. It is logical to have different testing groups in an organization for each testing phase of a software development life cycle. However, it is recommended that the unit tests be developed and executed by the software developers themselves, rather than an independent group of unit test engineers. The programmer who develops a software unit should take the ownership of producing good-quality software to his or her satisfaction. Therefore, instead of forming a unit test group, software developers should be given the responsibilities of testing their own code. The acceptance test group is formed on a demand basis consisting of people from different backgrounds, such as integration test engineers, system test engineers, customer support engineers, and marketing engineers. The test group is dismantled after the project is completed. In any organization, it is recommended to have at least two test groups: integration test group and system test group. In the following sections, their details are discussed.

#### Integration Test Group
System integration testing, or simply, integration testing, is performed by an integration test group. Integration testing requires a thorough knowledge of the modules
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.529 -->
- 16.1 TEST GROUPS and their interfaces. Since large systems are integrated in an incremental manner, possibly by using the concept of incremental builds, the integration test personnel must be very conversant with the idea of builds. Thus, it natural that software developers, who together built the modules, must be involved in performing integration testing. In practice, the developers themselves may integrate the system. The system architects are also involved in integration testing for complex systems because of their thorough understanding of the larger picture of the system. The mandate of this group is to ensure that unit-tested modules operate correctly when they are combined. The modules are combined by following the software structure identified during system design. System integration is performed as a part of the larger concept of system development. The leader of the integration test group reports to the software development manager. In addition to integrating the system, the test group may perform other duties, such as code inspection, configuration management, release management, and management of development laboratory. The activities pertaining to this group are described in Chapter 7.

#### System Test Group
A system test group is a team whose primary job is to perform testing without any bias and fear. The system test group is truly an independent group, and it usually has a separate head count and budget. Separate head count means that people are specifically hired and retained to perform testing. The reader may recall that some development engineers take up the role of an integration test engineer. However, to eliminate the possibility of any bias in system-level testing, the task is performed by a separate group, and not by some members of the development group. The manager of this group does not report to hardware or software development managers.
Rather, they are all peers at the organizational level. The mandate of this group is to ensure that the system requirements have been satisfied and that the system is acceptable. The system test group conducts different categories of tests as discussed in Chapter 8. To facilitate the system to be eventually accepted by the customer, the group executes business acceptance tests identified in the user acceptance test plan.
- The system test group can be further divided into several focused subgroups as the size of an organization becomes large: development test group, performance test group, scalability test group, automation test group, and sustaining test group, as shown in Figure 16.1. Each of the groups may be headed by a line manager, who in turn reports to the senior-level manager in charge of the system test group.
The system test group structure must be regularly reviewed and adjusted to meet shifting internal and external needs. Note that the structure of the system test group is organized on a functional basis, and not on a project basis. A long-lasting organization of a test group will lead to better development of its member skills.
- In order to form a test group, a crucial thing is the size of the system test group. This essentially tells us the number of people should be performing system-level testing. The size of the system test group impacts the delivered quality of the product, the development cost of the product, and the time to deliver the product. The tester–developer ratio is a matter of considerable debate. In practice,
2, 2
- 3, and 1
- 4 are common values of the tester–developer ratio [1]. An appropriate

<!-- p.530 -->
- TEST TEAM ORGANIZATION
- Executive management
- Software
- System test
- Hardware group group group
- Integration
- Software test group developers
Development
- Performance scalability
- Automation
- Sustaining test group test group test group test group test group
Figure 16.1
- Structure of test groups.
value of the ratio depends upon the nature of the software under development. A value of the ratio is estimated during the development of a test planning document, and it has been discussed in Chapter 12.
- The focus of this group is on the testing of
- Development Test Group new features in a particular release. This includes basic tests, functionality tests, robustness tests, interoperability tests, stress tests, load and stability tests, regression tests, documentation tests, and business acceptance tests.
- This group puts emphasis on system perfor-
- Performance Test Group mance. Tests are conducted to identify system bottlenecks and recommendations are made to the developers for improving system performance. The group uses test, measurement, and analysis tools to carry out its tasks. This group may take up additional responsibilities such as reliability testing.
- The focus of this group is on determining whether
- Scalability Test Group or not the system can scale up to its engineering limits. For example, a cellular phone network might have been designed with certain engineering limits in mind, such as the maximum number of base stations it can support, the maximum number of simultaneous calls it can handle, and so on. The group tests whether the designed system can reach those limits. This group may take up additional responsibilities such as load and stability testing.
- The responsibility of this group is to develop test
- Automation Test Group automation infrastructure, test libraries, and tests tools. This group assists other groups in the development of automated test suites.
- This group maintains the software quality through-
- Sustaining Test Group out the product's market life. This team is responsible for maintaining the corrective aspect of software maintenance. The group works very closely with customers and conducts regression testing of patch software.

<!-- p.531 -->
- 16.2 SOFTWARE QUALITY ASSURANCE GROUP

#### SOFTWARE QUALITY ASSURANCE GROUP
Software testing is a part of the larger concept of software quality assurance. Testing encompasses the processes of finding defects and fixing them. Defects can be found through a combination of code inspection and actual execution of test cases. On the other hand, software quality assurance deals not only with the location of the defects but also with mechanisms to prevent defects. In the IEEE standard 610-12-1990
[2] quality assurance is defined as follows:
- 1. A planned and systematic pattern of all actions necessary to provide ade- quate confidence that an item or product conforms to established technical requirements
- 2. A set of activities designed to evaluate the process by which products are developed or manufactured
The first item above deals with testing which contributes to the quality of a product.
The second item is procedural in nature; it includes actively ensuring the continuous improvement of product quality. This implies that a software quality assurance group has a larger role in ensuring conformance to the best development practices throughout the organization. Such a role is well beyond the scope of a test group.
The software quality assurance group should have sufficient authority, power, and standing to work with the entire organization in defining processes and dictating peers to follow the processes [3]. The software quality assurance team should have sufficient members to do a thorough and professional job at system testing as well as quality management work. It is recommended to have a separate group for quality management work, as shown in Figure 16.2, rather than assign quality management task to system test engineers.
- This group works on customizing software
- Quality Management Group development processes and ensuring that processes are adhered to. The group is responsible for creating and implementing a quality management program plan for the entire organization by following a standard framework, such as the ISO9000:2000 quality model. The group proactively works to drive process improvement initiatives across the organization. The group makes an effort to understand the best practices followed around the world through systematic benchmarking and to amalgamate those practices with the one existing within the organization. The team can take up additional responsibilities to implement
- Quality assurance group
- Quality Management
- System test group group
Figure 16.2
- Structure of software quality assurance group.

<!-- p.532 -->
- TEST TEAM ORGANIZATION automated collection, tracking, and reporting of metrics relevant to product development, testing, and project management.
- Quality control is another term that is often used in the literature. Quality control is defined in the IEEE standard 610 [2] as a set of activities designed to evaluate the quality of developed or manufactured products. The term is used in a production or hardware manufacturing environment, where a large number of physical items are produced and shipped. Each of the items has to go through a testing process to ensure that the quality of the product is good enough for shipment; otherwise, the item is rejected. The quality check is conducted by the quality control group within the manufacturing organization, and the person who conducts the testing is called a quality controller.

#### SYSTEM TEST TEAM HIERARCHY
Five kinds of subgroups within the system test group of an organization have been identified in Section 16.1.2. Each subgroup is organized in a hierarchical fashion headed by a test manager. The size of a test subgroup can grow to a maximum of
12 test engineers. A subgroup with more than 12 members may be divided into two subgroups for better management. Members of a subgroup include technical leaders, principal engineers, senior engineers, and junior engineers as depicted in
Figure 16.3.
- The duties of the team members are different from subgroup to subgroup.
The role and responsibilities of each team member must be clearly defined. In the following, we give a brief description of the role and responsibilities for each kind of team member that are common to most organizations:
- Test Managers: The manager of a test subgroup is a key person in charge of all aspects of the assigned testing task. The manager leads the group by working with other test subgroups to perform testing functions to ensure that high-quality products are released. The administrative responsibilities
- Test manager
- Technical leader 1
- Technical leader 2, ...
- Principal engineer 1
- Principal engineer 2, ...
- Senior engineer 1
- Senior engineer 2, ...
- Junior engineer 1
- Junior engineer 2, ...
Figure 16.3
- System test team hierarchy.

<!-- p.533 -->
- 16.4 EFFECTIVE STAFFING OF TEST ENGINEERS of a manager include managing the budget, hiring personnel, assigning tasks, training personnel, developing their career, and reviewing their per- formance. The technical responsibilities of a test manager include (i) devel- oping a test plan, executing a test plan, and handling crises; (ii) developing, following, and improving test processes; and (iii) defining, collecting, and analyzing metrics. The manager is proactive in improving people, produc- tivity, and processes. The manager is expected to be able to work with other test groups within the company as well as the customer test organi- zation. A particular test group may be located in different places and even different countries. The test manager acts as a nodal point between upper management, project management, quality management, and the marketing people.
- Junior Engineers: New, inexperienced test engineers are put at a junior level. They gain experience by assisting the senior and principal engineers in charge of test execution, setting up of test beds, and developing scripts for test automation. They may also be asked to test the user manual, the on-line help feature, and the graphical user interface.
- Senior Engineers: The senior engineers design, develop, and execute test cases. They design and set up test laboratories and environments. Senior engineers assist software developers in reproducing known defects. They participate in test plan review meetings and support maintenance of test laboratories, automated test suites, and test tools. Test tools include a defect tracking system and a test factory.
- Principal Engineers: The principal engineers are test specialists respon- sible for test planning, test automation, test environment planning, test tool development, procurement of test equipment, performance modeling, reliability engineering, and business acceptance testing. In addition, the principal engineers execute test cases and mentor junior engineers within the group.
- Technical Leaders: A technical leader often needs to coordinate the tasks of many engineers working on complex projects. At this level the engi- neer should have technical testing skills of a principal engineer as well as negotiation skills, process and project management skills, and communica- tion skills. The technical leader provides the strategic direction for software testing, assists test managers in collecting test metrics, coordinates test plan review meetings, attends entry/exit criteria review meetings, and partici- pates in cross-functional review meetings such as for requirements review, functional specification review, and entry/exit criteria selection.

#### EFFECTIVE STAFFING OF TEST ENGINEERS
Designing test cases to reveal defects in a complex system is a challenging task.
One may not get as much satisfaction from designing test cases as from designing a system. However, designing test cases to reveal defects in a system is definitely

<!-- p.534 -->
- TEST TEAM ORGANIZATION an ingenuous task. Top-notch test engineering talent is not only desirable but also essential to making high-quality products. A poor-quality test engineer can do much damage in terms of reporting false positives and false negatives. A hiring process should focus on never letting in a bad fit, even if that means accidentally rejecting some good fits. One must remember the saying, you can only be as good as your people. A leader must set a personal standard to staff the team with the best test engineers, developing them fully, and letting them take advantage of opportunities.
- A team leader must have a clear picture of the experience and skills required for a test position. It is useful to keep in mind the following five-C characteristics identified by Bill Hetzel [4] that a good test engineer must possess.
- 1. Controlled: A test engineer must be organized, disciplined, and method- ical in his or her work.
- 2. Comprehensive: A test engineer must be very attentive to the details [5].
- 3. Considerate: A test engineer must have good interpersonal skills such as the ability to handle aggressive behavior, not to be easily offended, to be malleable, and, finally, to bring situations to a win–win closure.
- 4. Critical: A test engineer must be very good in analysis and assertive- ness. Assertiveness typically consists of being persistent, using multiple methods of reflective listening to determine exactly what is being com- municated.
- 5. Competent: A test engineer must be aware of test techniques, tools, tech- nology, and domain knowledge that can be used in order to carry out the job efficiently.
In addition to the five-C characteristics, test engineers are expected to have the following skills [6] as a part of their competence to become successful test specialists:
- Have credibility with software developers
- Understand developers' terminologies
- Know when the code is ready for testing
- Be able to evaluate the impact of a problem on the customers
- Assist software developers in expediting defect resolution
- Reduce false-positive and false-negative results in testing
- Develop expertise in test automation
- Mentor the junior test engineers
- A successful test team is made up of members whose strengths are complementary. An effort must be made to avoid hiring test engineers who are mirror images of existing staff or yourself. Otherwise, the team will be constrained with limited skills and perspectives. The team should be well balanced with people who have a variety of skills. There should be a good cross section of experience and technical abilities. Therefore, it is advisable to have people on the test team with

<!-- p.535 -->
- 16.4 EFFECTIVE STAFFING OF TEST ENGINEERS diverse background and experience, such as developers, integration testers, information technology administrators, technical support personnel, technical writers, quality management personnel, experienced test engineers, and recent graduates.
The roles of people with such diverse backgrounds are explained in the following.
- Developers: A developer's expertise in system design, coding, and unit testing is very useful in becoming an effective test engineers. To effectively communicate with software developers, test engineers must use their vocab- ulary, such as object, class, inheritance, polymorphism, variables, pointers, structures, and so on, to have credibility with the software development group. Code development experience is useful when a test engineer partici- pates in code review. Another reason for test engineers to have development experience is to be able to automate the tests without much problem. A key criterion in hiring is to develop competency and effectiveness in the long term, anticipating the staffing needs and challenges one will face in the future. In the long term, automation of tests is a key process activity for a test organization to be successful. Therefore, it is better to staff a test team with personnel having much coding experience.
- Integration Testers: Experienced integration test engineers are an asset in the system test group. When an integration test engineer experiences a defect, he or she is in a better position to identify the area where the problem may exist and assist developers in expediting defect resolution.
- It saves the developers much time because they do not have to attempt to reproduce the problem(s). Test engineers with integration testing experience are in a better position to know when the code is ready for system-level testing.
- Information Technology Administrators: Information technology (IT) administrators are very knowledgeable in configuring; setting up routers, servers, and firewalls; and troubleshooting. In addition, they know about different kinds of tools available in the market. Test engineers with IT experience can easily set up the test environments and maintain test labo- ratories.
- Technical Support Personnel: Customer support engineers are often good testers, especially in performing high level-tests such as acceptance tests.
- They are in a position to evaluate the impact of a defect on the customers.
- Their knowledge of business functions and interaction with many different customers make them invaluable to a test group.
- Technical Writers: One of the tasks of a system test engineer is to go through all the manuals, user guides, troubleshooting guides, and release notes. Therefore, it is useful to have technical writers in a test group to execute documentation tests. The idea in performing documentation tests is to ensure that all the user documentations are accurate and usable. More- over, they can be useful in performing usability and graphical user interface testing.

<!-- p.536 -->
- TEST TEAM ORGANIZATION
- System Test Engineers: It is effective and efficient to hire test specialists who are already trained, say, by another company, in test techniques, tools, technology, and domain knowledge. An experienced test engineer knows the various testing strategies and techniques used to find more defects with less effort, including thorough understanding of system architectures and their functionalities, programming languages, code structures, and imple- mentations. This is also a good way to acquire expertise in specific testing tools and domain knowledge.
- Recent Graduates: One can hire recent engineering graduates as junior test engineers and train them the way one wants them to be. They are much eager, enthusiastic, and willing to learn more about testing. They are good at developing test tools and automating test cases. New graduates need mentoring from a senior test engineer to be productive.

#### RECRUITING TEST ENGINEERS
Interviewing is the primary way of evaluating applicants in the recruiting process. One must possess good skills at identifying the strengths and weaknesses of an applicant. However, interviewing is a skill that improves with practice. The following characteristics make an excellent interviewer:
- The interviewer should be prepared in advance.
- The interviewer must be a good listener.
- The interviewer must be focused in questioning and probing.
- The interviewer needs to accurately document his or her assessment of the candidate during the interview.
- It is effective to give the candidate an opportunity to ask questions.
- It is effective to be focused on specific requirements of the job to be filled and not on the resume.
- It is fruitful to evaluate an applicant based on facts and data, rather than one's "gut feeling."
A recruiting process must be in place in order to be effective in hiring excellent test engineers. Six simple phases are recommended to be followed in staffing the system test team, as illustrated in Figure 16.4.

#### Job Requisition
The first step in hiring is to get an approval from executive management, which is sometimes referred to as having a "requisition number." A requisition number means that the position has been approved by the chief financial officer (CFO)
of the organization. The requisition application form, which is usually available from the human resources department, is filled out and submitted to executive

<!-- p.537 -->
- 16.5 RECRUITING TEST ENGINEERS
- Job requisition
- Job profiling
- Screening resumes
- Coordinating interview team
- Interviewing
- Decision making
Figure 16.4
- Six phases of effective recruiting process.
management for approval. The following information is provided on the application form: title of the position, salary range, and justification. The hiring manager needs to justify why and for which test project this position is being created and explain the impact if this position is not filled. Salary may vary depending on the test position, experience, and education sought in an applicant. Therefore, it is recommended to put a range, rather than an exact figure. Of course, the salary range should be based on the recommended guidelines provided by the human resources department. It is recommended to have a requisition number for the test position from human resources before proceeding to the next step in the hiring process.

#### Job Profiling
During or after the requisition phase one determines the specific requirements, also called a job profile, of the job to be filled. At this point it is useful to keep in mind the principle: if you don't know what you are looking for, you're not likely to find it. The job profile serves two purposes: (i) for job posting by recruiters at various places such as career portals, job fairs, newspapers, and state department of employment and (ii) as a formal definition of the role and responsibilities of the new hiree that can be used when the applicant is interviewed. A job profile contains the following information:
- Position
- Essential duties and responsibilities
- Skills and competence
- Experience
- Education, training, certificate, security clearances (if required)

#### Screening Resumes
Resumes come from different sources, including employee referrals, advertisements, job fairs, career portals, college job boards, and agencies. Evaluate the

<!-- p.538 -->
- TEST TEAM ORGANIZATION resumes against the job profile without delay. Identify the qualified candidates by addressing the following three critical questions:
- Does the candidate possess the necessary experience and skills to do the job?
- What is the candidate's motivation to do the job and will the candidate fit within the company culture?
- How will the candidate perform on the job?
The resume of an applicant is likely to answer the first question. For the other two questions, one may schedule an interview with the candidate. To cut cost and save time, the idea of a phone interview is gaining much ground. The telephone interview should continue uninterrupted for 30 minutes and be documented. One can ask open-ended questions about candidates' past actions to explore their behavior and the motivation behind them. An example of an open-ended question is: Tell me about one or two defects you reported and how you verified the fixes. Another open-ended question is: What is your motivation for doing this kind of work?
- At this point it is useful to recall the five-C characteristics. An example question that explores the controlled characteristic is: Can you tell me about a specific project where you had a million details? A question that explores the probing ability of an applicant is: What method do you use to keep track of all the defects you need to verify? At the end of the telephone screening, the candidate should be allowed to ask questions. Hiring is a two-way street, meaning the hiring test manager and the candidate need to develop mutual respect. By the end of the telephone screening, one should have answers to all three questions. If an answer to any of the three questions is not positive, the resume should be put aside and the interview terminated. Otherwise, an on-site interview with the candidate should be scheduled.

#### Coordinating an Interview Team
The method of using multiple interviewers helps reduce the individual bias, makes efficient use of individual interviewer time, and permits the collection of in-depth information about the candidate. The following guidelines can help make the team interview process effective:
- 1. One person coordinates the team interview process.
- 2. The team size may vary from three to six, and at least one member must be from another group, such as software development or customer sup- port. Other managers may be included in the team to interview principal engineers, technical leads, or management candidates.
- 3. Give each interviewer a copy of the job profile and the candidate's resume.
- This will ensure that the interviewers know about the candidate's back- ground before the meeting and what to look for when they interview.
- 4. Assign each interviewer a different dimension of the job so that each can focus on a specific area. For example, one person could obtain information

<!-- p.539 -->
- 16.5 RECRUITING TEST ENGINEERS on technical skills, another on professional skills, and a third about the candidate's behavior. Some overlap in their assigned areas will give more than one perspective on each skill area.
- 5. Have each interviewer use a standard outline containing questions that focus on the candidate's past behavior and accomplishments in the area being evaluated. Decide which interviewer will tell the applicant about various aspects of the job and the test organization so the interviewers do not repeat or contradict one another. Schedule that interviewer as the first to meet the candidate.
- 6. After the interview, have each interviewer rate the candidate on the dimen- sion he or she was assigned.

#### Interviewing
One must remember that interviewing is a process for gathering information about the candidate. The gathered information is used to evaluate the candidate immediately after the interview. Questioning and probing are two important aspects of an interview. After asking the right question, the interviewer should remain silent to allow the candidate to formulate a response and should listen carefully. A follow-up question will help to understand and assess the depth of the candidate's experience. Providing examples and time to think will help the candidate come up with an answer. It is the interviewer's responsibility to provide a memorable environment.
In order to improve the effectiveness of an interview, the interviewes may follow these steps:
- 1. Introduce yourself and your position to give the interview a gentle start.
- 2. If you are the first interviewer, then explain the various aspects of the job and the test organization.
- 3. Ask the first question based on the specific assigned area that needs to be explored. Take notes by paraphrasing what was said. Probe until you get an accurate understanding.
- 4. Ask the next question and probe until you get a good understanding.
- Similarly, ask more questions.
- 5. Invite the candidate to ask a few questions.
- 6. Close the interview and introduce the applicant to the next interviewer.
- 7. Complete the evaluation immediately after the interview.
During the interview aim for an 80/20 ratio of talk of the applicant to the interviewer. Display energy and show enthusiasm for the job for which the candidate is being interviewed. Be precise with the language, and interrupt the candidate with
"I understand," "I agree," or "I appreciate" phrases. Formulating questions is a critical aspect of a successful interview. Therefore, be prepared with a questionnaire before the interview. In the following, we provide some sample questions in each dimension of the five-C characteristics.

<!-- p.540 -->
- TEST TEAM ORGANIZATION
- Meticulous and thorough:
- Can you tell me about a specific test project where you had a large number of details? (Probe) How did you organize them?
- Systematized and tidy:
- What do you do to keep yourself on track for your commitments and priorities?
- What method do you have for keeping track of what you have agreed to with clients or colleagues?
- Dependable and trustworthy:
- Tell me about a team project you worked on. (Probe) What was the project and how were responsibilities assigned and managed? (Probe)
- How did you manage your responsibilities?
- Precise and scrupulous:
- How do you approach completing testing tasks?
- Give me an example of a test project that demanded precision and thoroughness.
- Walk me through your solution to one of the most difficult testing prob- lems you have faced.
- Written communication:
- What rules, or standards, do you personally follow when writing a test plan document? Describe a time when you had to compose an acceptance test plan document to be viewed by people with diverse backgrounds.
- How do you write a defect report?
- Accomplish and Carrythrough:
- Describe a time when you worked hard on a test project only to end without completing it? (Probe) Why did it not get finished?
- Tell me about a test project that you led? (Probe) What did the project accomplish and what did you do?
- Adjustable and malleable:
- Have you ever had to shift gears in the middle of a test project? (Probe)
- What happened and what did you do?
- Synergetic and team player:
- Do you prefer working on your own or in a team?
- People who work on test projects often find that priorities vary or last-minute things occur that cause you to have to change what you are doing or pinch-hit for someone else. Has that ever happened to you? (Probe) What did you do?
- Tell me about a recent test project that was a success. (Probe) What made the project so successful?

<!-- p.541 -->
- 16.5 RECRUITING TEST ENGINEERS
- Verbal communication:
- In your last job who did you have to communicate with on a regular basis? (Probe) How did you communicate with them? How would you describe yourself as a communicator?
- Tell me about the manner and the tone you used to discuss a defect report with other members in a project team meeting.
- Tactful and relationship building:
- Tell me about your best business relationships.
- Describe a situation where you had to build a relationship with someone
- (developers) you did not like.
- What makes a good working relationship?
- With what type of people do you like to work?
- Determined and tenacious:
- Tell me about a time when you really had to persist to get the outcome you wanted.
- Tell me about a controversial defect for which you advocated.
- Results driven and goal oriented:
- Do you consider yourself goal driven or task driven? (Probe) Can you give me an example?
- Can you explain the strategy you followed in your last testing project?
- (Probe) What was your tactics to execute the strategy?
- What personal goals have you set for the next year or so?
- Describe the career you see for yourself in testing?
- Fast learner and quick study:
- Describe a situation where you had to learn new testing skills quickly before you could start? (Probe) How did you handle the fast-paced learning?
- Innovative and visionary:
- Give me some specific examples of creative solutions of which are proud? (Probe) What did others think about them?
Apart from evaluating the candidate's technical and interpersonnel skills, other kinds of assessments are conducted to ensure that the candidate can and will do the job. These assessments are explained in the following.
- Assess the candidate's listening skills by observing whether or not the candidate frequently interrupts the interviewer.
- Assess how well the candidate answers the questions. Observe whether or not the answers are well articulated and brief.
- Assess the kinds of questions the candidate asks and whether or not the candidate takes the initiative to know more about the position and the company.

<!-- p.542 -->
- TEST TEAM ORGANIZATION
- Assess the response to know whether the candidate will do the job whatever it takes.
- Take note of the attitude of the candidate toward the testing profession.
- Take note of the candidate's attitude toward supervisors and colleagues in past workplaces.
- If the resume indicates excessive job changes, observe how the candidate explains it. Frequent job changes may indicate that the candidate may not be a stable person, may easily get bored, or cannot get along with colleagues.
- Do not hire an engineer who did not get a job as a software developer. A bad software developer is not likely to make a good software tester.
It is important to select good, incisive questions. At the same time, it is counterproductive to ask ineffective questions. Some examples of types of ineffective questions are as follows:
- A question that produces a "yes" or "no" answer is ineffective unless the candidate is asked to justify the answer.
- It is not useful to provide a lead in a question. For example, "You must have had to work over the weekend to get everything done on time?" can be adapted to "What did you do to handle the situation?" to elicit a more meaningful response.
- It is not conducive to ask a threatening question. The question, "Why didn't you work over the weekend?" may be perceived as threatening.
- Such a question may put candidates on the defensive and may inhibit their responses during the rest of the interview.
- Avoid multiple-choice questions. These questions may create confusion in the mind of the candidate.
- Completely avoid questions about philosophy, beliefs, and opinion. An example is "In your opinion, what qualities are essential to be an effective test engineer?" Candidates tend to answer what the interviewer wants to hear.
- Avoid illegal questions. A question can be considered illegal if it can be used to discriminate against the candidate on a basis that is not critical to the job. Avoid questions that may probe for a possible disability, personal characteristics, or personal situation. Examples of such questions are as follows:
- What is your date of birth?
- Is your wife expecting a child?
- How will your spouse feel about you traveling?
- What does your spouse do?
- Do you have any handicaps that might prevent you from performing this job?
- By the way, where did you say you are from?

<!-- p.543 -->
- 16.6 RETAINING TEST ENGINEERS
- Show me your green card?
- I have a little kid, how many do you have?
- Are your kids in daycare?
It is more effective to perform an evaluation of the candidate right after the interview. This is because the general impression about the candidate is still fresh in the mind of the interviewer. The evaluation should contain the following information:
- Basic information: State the position, the candidate's name, the inter- viewer's name, and the date.
- Professional skill: Rank on a scale of 1 (poor) to 10 (excellent).
- Behaviors: Rank on a scale of 1 (poor) to 10 (excellent).
- Organizational fit: Rank on a scale of 1 (poor) to 10 (excellent).
- Strengths: Summarize the candidate's strengths for this position.
- Weakness: Summarize the candidate's weaknesses for this position.
- General comments: State any other information that may be useful.

#### Making a Decision
It is recommended to have a debriefing meeting of all the interviewers at the end of the interview to compare their individual ratings. If there is a discrepancy among the ratings, a consensus is sought. A reference check needs to be done for a candidate about to be hired. Such checks provide additional and valuable information about the candidate which may not be possible to obtain during an interview process. Attention must be given to the words the references use during the conversation, hence the underlying message. The hiring manager should make a decision as quickly as possible because good candidates do not stay in the market for long.

#### RETAINING TEST ENGINEERS
Retaining testers is a big challenge, especially in today's market. Test engineers must know they have support from various levels of management. Managers should be encouraged to recognize testing efforts at par with development efforts. Management should treat its test engineers as professionals and as a part of the overall team that delivers a quality product. The following are key factors that positively impact the ability of an organization to retain good system test engineers.

#### Career Path
It is desirable to have a clear career path within the system testing group to be able to attract and retain qualified staff test engineers. Each organization needs to establish its own career path and responsibility levels for test engineers. This can be similar to the test team hierarchy described in Section 16.3. An organization

<!-- p.544 -->
- TEST TEAM ORGANIZATION can establish performance- and experience-based criteria to move from one role to another. To deliver high-quality products, testing must not be a dead-end career path. There must be ample opportunities within an organization for test engineers to move into other areas, such as development, system engineering, customer support, and project management. A test manager must work with team members for their career advancement—this is true for any division of an organization, and it is no different for system test engineers.

#### Training
Testing technology is changing almost as fast as development. Training is necessary to continually improve testing knowledge, business knowledge, interpersonal skill, leadership capability, communication skills, and process issues related to testing. For example, testing tools are changing with the technology. It is no longer cost-effective to build in-house automation tools when there are corporations focusing on just that effort. Testing tools should be continuously evaluated to know what they can and cannot do and test engineers should be trained in new tools. If test engineers have not done any test automation, they should be encouraged to attend some introductory lectures on test automation. They are likely to become very good in the development of automated test cases with some training. There are several options available to train the staff [7]:
- On-Site Commercial Training: An individual contractor from another company is invited to train a group of system test engineers. Training materials are customized to meet the unique needs of the group. The trainer provides hands-on training on test tools for automation, code review pro- cess, and design of test cases using examples from the domain of interest.
- Public Forum Training: Individual test engineers are sent to a public training class. This is useful if the group size is small. Here, the instructor cannot customize the material for a couple of students because the students may be from different companies with diverse backgrounds.
- In-House Training: Some companies run in-house training programs for new employees in development and quality assurance processes, such as the
- ISO certification process. The drawbacks of this approach are the unavail- ability of good trainers and lack of good training materials.
- Specialty Training: There are many special training programs avail- able, such as web-enabled training and distance learning. There are product-based training programs, such as Microsoft's certified systems engineer (MCSE) and Cisco's certified internetwork expert (CCIE). It is important for a network system test engineer to have a thorough understanding of how a network system works, rather than just if it works.
- Mentoring: This is a process where a new employee works with a senior, experienced system test engineer called a mentor. The mentor's job is to train and promote the career of a newly hired test engineer. A mentor's

<!-- p.545 -->
- 16.7 TEAM BUILDING responsibility begins the day the new person arrives for work. A mentor owns the following minimal responsibilities:
- Showing how to fill out corporate paperwork to get things done
- Handling questions the person may have regarding normal everyday operations
- Training the person in the methodology being used
- Having discussions on how to test, what are good tests, when, how, and why tools should be used, and so on

#### Reward System
Rewards are a great way to encourage people to continue improving and stay within the test organization. Salary increment based on merit, pay range adjustment, stock option, and office environment are all the things that can make a difference.
Pay is not everything, but it is definitely an issue that must be addressed. It is recommended to have test engineers' pay scales above developers'. The key idea is to attract developers in to the testing group and then train them to be system testers. Another way to appreciate the good work of test engineers is to institute a formal awards program with certificates, plaques, and other awards, such as gift certificates from a very nice restaurant, to honor teams for their special effort.

#### TEAM BUILDING
It is important that the test engineers in a group work together with solidarity to maximize the ultimate success of the group. Building a team attitude means managing the engineers in a way that fosters teamwork instead of individual gains.
It involves ongoing effort and practice among all the team members, including the team manager. The essential ingredients of a good work environment for test engineers are explained in the following.

#### Expectations
All test engineers should know what their assignments are and the expectations that come with the assignments. They should also know the larger consequences of not being able to meet the expectations. The role and responsibilities of a test engineer need to be clearly defined. Team members need to have opportunities to clarify and, if possible, negotiate their roles and relationships with one another. Team members may be empowered to work out responsibilities and roles among themselves and report their recommendations to the test manager. A test manager should schedule a weekly one-on-one meeting with each test engineer to talk about how things are going and to know the engineers and their interests beyond the official work. A manager needs to listen to their concerns and show empathy, understanding, and encouragement. Informal discussions and sharing of thoughts can go a long way in understanding their needs, and a manager can help them to improve their self-esteem.

<!-- p.546 -->
- TEST TEAM ORGANIZATION

#### Consistency
Consistency is typically something system test engineers look for in their testing.
Having it in the testing process is just as beneficial. The process should not be a fluid one—it should be changing all the time. For example, when filing a defect, the severity of the defect must be assigned based on the defined criteria, and it should not be changed from time to time. It should be used consistently throughout the organization. Stability is essential for successful testing of software, and the same holds for the processes people are expected to follow. It is important to be consistent with the entry and exit criteria for testing. If and when inconsistency is accepted, it is necessary to tell the reasons to everyone and indicate the need to correct the direction.

#### Information Sharing
Sharing information is key to being successful. An atmosphere for timely, smooth flow of high-value information between self and system test engineers should be created and open expression of ideas and opinions encouraged. Methods for expressing ideas and opinions include e-mail, white boards, discussions, presentations, centralized documentation repositories, and short and regular meetings. Test engineers should be kept up-to-date with useful information, such as company policy change, upcoming test projects, and organizational events. It is important to ensure that there are no surprises for the team members. Team members should be encouraged to share beneficial information by talking. Direct and open communication with others fosters trust, enhances information flow, and builds stronger relationship. Brainstorming is also an efficient method for information sharing. A manger needs to take notes during the brainstorming sessions to distribute the minutes. At these sessions, all ideas are welcome, but no analysis is performed during the meetings. Brainstorming sessions are generally fun and educational. Sometimes the most ridiculous sounding idea becomes the concept in the future.

#### Standardization
It is imperative to have a standard vocabulary of terms so everyone understands what is being said. For instance, in a defect review meeting of eight people, if a test manager asks the question "What is the difference between priority and severity of a defect?" one will hear many different answers. Standardization of terminology will not only help the team, but if it is shared with others in the organization, the terms will begin showing up in requirements and other documents. Eventually, everyone will understand what is being said.

#### Test Environments
It would be reasonable to ask "What do test environments have to do with team building?" Having test environments that can be shared will greatly enhance testing efforts. However, if one has a single test environment, teamwork is critical to

<!-- p.547 -->
- 16.8 SUMMARY being responsive. Having good test environments leads to better team cohesiveness. A test environment should provide test engineers with access to the defect tracking database, test factory database, system configuration database, and other information resources to execute the test cases and report results efficiently. It is recommended to have a separate test laboratory, where the test environments can be set up by test engineers to execute test cases. To help the test organization to maximize productivity and efficiency through their test laboratory, the following ideas should be considered: (i) creating more than one test environment, (ii)
purchasing new tools and equipment, (iii) updating existing equipment, (iv) replacing old equipment, (v) keeping the test environments clean, and (vi) keeping an inventory of all the equipment in the laboratory.

#### Recognitions
It is productive and cost-effective to value the work every test engineer performs.
Verbal recognitions for engineer's contributions should be given. Acknowledging and celebrating the group accomplishment are a powerful way to recognize the team efforts and to keep the motivation and momentum afloat. The test team should be told that its efforts make a difference to the quality of the product through a personal memo. Special get-togethers, such as team lunches and breakfasts, should be organized upon successful completion of a test project.

#### SUMMARY
This chapter dealt with the organization of test groups in terms of functionality, management, and staffing. The recommendation is to have at least two test groups:
integration test group and system test group. Unit testing must be performed by the programmers during coding so that there is no need for a separate test group for unit-level testing. A integration test group largely consists of developers. A system test group can be further divided into a number of subgroups, each handling a specialized task, as an organization grows. The need for differentiating between the quality assurance group and the system testing group was explained. The mandate of a quality assurance group is much broader than a system testing group. A quality assurance group has a larger role in ensuring conformance to best development practices throughout the organization, which is beyond the scope of a system test group.
- Next, details of effectively staffing junior, senior, and principal test engineers were presented. Six simple phases of recruiting test engineers were discussed:
job requisition, job profiling, screening resume, coordinating an interview team, interviewing, and decision making. The chapter explained some details of how to retain test engineers by means of training, rewarding, and establishing a clear career path for them within the test organization.
- Finally, the chapter explained the ways to build and manage a test team with solidarity in a way that fosters team spirit instead of individual gain. Six

<!-- p.548 -->
- TEST TEAM ORGANIZATION ingredients were discussed to maximize the effectiveness of a test team: expectations, consistency, information sharing, standardization, testing environment, and recognition.

#### LITERATURE REVIEW
A good discussion of test team organization, staffing test engineers, and management of test teams can be found in Chapters 8 and 9 of the books by Black [3]
and Craig and Jaskiel [7], respectively. Each chapter presents useful examples and opinions concerning hiring, test organizations, motivating testers, and managing test team. In addition, the book by Craig and Jaskiel presents an excellent chapter, namely Chapter 10, on what makes a good test manager. A good tutorial on test team management can be found in Chapter 5 of the book by Dustin, Rashka, and
Paul [1]. The chapter contains sections on the organizational structure of a test team, test effort sizing, test engineer recruiting, and roles and responsibilities of a test manager and a test engineer.
- A description of career paths for test engineers can be found in E. Weyuker,
T. Ostrand, J. Brophy, and R. Prasad, "Clearing a Career Path for Software
Tester," IEEE Software, Vol. 17, No. 2, March/April 2000, pp. 76–82. The authors describe five phases, namely apprenticeship, mastery, specialization, leadership, and top-level tester, in a test engineer career path at AT&T. The researchers have identified a group of general engineering skills that a test engineer needs to have.
The general skill set includes knowledge about computers, system architecture, software development methods, information systems, and operating and database systems.
- Successful Manager's Handbook
- (B. Davis, C. Skube, L. Hellervik,
S. Gebelein, and J. Sheard, Personnel Decisions International, Minneapolis, 1996)
is a comprehensive book on improving managerial skills. The book contains a thorough discussion of how to become an effective manager by practicing nine dimensions/factors: administrative factor, leadership factor, interpersonal factor, communication factor, motivation factor, self-management factor, organizational knowledge factor, organizational strategy factor, and thinking factor. This is a highly recommended book to become a successful test manager.

#### REFERENCES
1. E. Dustin, J. Rashka, and J. Paul. Automated Software Testing: Introduction, Management, and Performance. Addison-Wesley, Reading, MA, 1999.
2. Institute of Electrical and Electronics Engineers (IEEE). IEEE Standard Glossary of Software Engineering Terminology, IEEE standard 610. 12–1990. IEEE, New York, 1990.
3. R. Black. Managing Testing Process, 2nd ed. Wiley, New York, 2002.
4. B. Hetzel. The Complete Guide to Software Testing. Wiley, New York, 1988.
5. J. J. Cappel, V. R. Prybutok, and B. Varghese. A Closer Look At: Attention to Detail. Communications of the ACM , July 2005, pp. 87-92.
6. J. Cook. Building a Responsive Testing Team. Paper presented at the International Conference on
Software Testing, Analysis and Review, Orlando, FL, May 1999.

<!-- p.549 -->
- REFERENCES
7. R. D. Craig and S. P. Jaskiel. Systematic Software Testing. Artech House, Norwood, MA, 2002.

**Exercises**
1. Why does the integration test group function within the development group?
2. Unit-level tests are designed and executed by individual developers. Why don't
- we form a unit test group within a development group similar to an integration test group?
3. Discuss the advantages and disadvantages of having an independent system
- test group that is separated from the software development group with its own reporting structure.
4. What are the roles and responsibilities of a test manager and a (software)
- quality assurance manager?
5. Assume that you are a system test manager for a startup software development
- organization. Your company develops software in the network security domain.
- You want to hire a new test engineer for your team. Prepare a job profile for the test engineer that you could use for job posting and for screening the applicants.
6. For the organization described in exercise 5, prepare a job profile for hiring a
- quality assurance manager to lead the quality management group.
7. Do you think you can ask the following questions during an interview. Justify
- your answers.
- (a) Do you smoke? We maintain a smoke-free work environment. Can you work without smoking on the job?
- (b) Have you ever been convicted of a felony?
- (c) Have you ever been arrested?
- (d) Have you ever tested positive for the AIDS virus?
- (e) Are you gay?
- (f) What kind of name is Sagar?
- (g) Is it an Indian name?
8. Write some of your interview questions to assess test engineers in the following
- areas:
- (a) Time management
- (b) Problem solving
- (c) Decision making
- (d) Multitasking
- (e) Leadership
- (f) Motivation
- (g) Sincerity

<!-- p.550 -->
- TEST TEAM ORGANIZATION
- Software development manager
- Software
- Integration
- System test developers testers group
Figure 16.5
- System test organization as part of development.
- (h) Work environment
- (i) Quickness and promptness
9. In small startup organizations, the system test group is a part of the development
- group, as shown in Figure 16.5. Do you think it is a good idea to have this structure? Justify your answer.
10. What role does a test manager play in building a system test team?
