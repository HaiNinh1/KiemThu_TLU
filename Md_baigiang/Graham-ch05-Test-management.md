# Graham et al. — Foundations of Software Testing (ISTQB Certification) — Chương 5: Test management

> Nguồn: `Foundations of software testing - ISTQB Certification.pdf` — trang 128–168 (PDF 207 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.128 -->

#### CHAPTER FIVE

#### Test management

#### T esting is a complex activity. Testing is often a distinct sub-project within the larger software development, maintenance, or integration project. Testing usually accounts for a substantial proportion of the overall project budget. Therefore, we must understand how we should manage the testing we do.
In this chapter, we cover essential topics for test management in six sections. The first relates to how to organize the testers and the testing. The second concerns the estimation, planning and strategizing of the test effort. The third addresses test progress monitoring, test reporting and test control. The fourth explains configuration management and its relationship to testing. The fifth covers the central topic of risk and how testing affects and is affected by product and project risks. The sixth and final section discusses the management of incidents, both product defects and other events that require further investigation.

#### 5.1 TEST ORGANIZATION

#### 1 Recognize the importance of independent testing. (Kl)

#### 2 List the benefits and drawbacks of independent testing within an organ

#### ization. (K2)

#### 3 Recognize the different team members to be considered for the creation

#### of a test team. (Kl)

#### 4 Recall the tasks of typical test leaders and testers. (Kl)
In this section, let's talk about organizing a test effort within a project. We'll look at the value of independent testing, and discuss the potential benefits and risks associated with independent testing. We will examine the various types of different test team members we might want on a test team. And we'll familiarize ourselves with the typical tasks performed by test leaders and testers.

#### As we go through this section, keep your eyes open for the glossary terms tester, test leader and

#### test manager.

<!-- p.129 -->

#### 5.1.1 Independent and integrated testing
- In Chapter 1 we talked about independent testing from the perspective of indi- vidual tester psychology. In this chapter, we'll look at the organizational and managerial implications of independence.
- The approaches to organizing a test team vary, as do the places in the organ- ization structure where the test team fits. Since testing is an assessment of quality, and since that assessment is not always positive, many organizations strive to create an organizational climate where testers can deliver an inde- pendent, objective assessment of quality.
- When thinking about how independent the test team is, recognize that inde- pendence is not an either/or condition, but a continuum. At one end of the continuum lies the absence of independence, where the programmer performs testing within the programming team.
- Moving toward independence, you find an integrated tester or group of testers working alongside the programmers, but still within and reporting to the development manager. You might find a team of testers who are independ- ent and outside the development team, but reporting to project management.
- Near the other end of the continuum lies complete independence. You might see a separate test team reporting into the organization at a point equal to the development or project team. You might find specialists in the business domain (such as users of the system), specialists in technology (such as data- base experts), and specialists in testing (such as security testers, certification testers, or test automation experts) in a separate test team, as part of a larger independent test team, or as part of a contract, outsourced test team. Let's examine the potential benefits and risks of independence, starting with the benefits.
- An independent tester can often see more, other, and different defects than a tester working within a programming team - or a tester who is by profession a programmer. While business analysts, marketing staff, designers, and pro- grammers bring their own assumptions to the specification and implementa- tion of the item under test, an independent tester brings a different set of assumptions to testing and to reviews, which often helps expose hidden defects and problems related to the group's way of thinking, as we discussed in
- Chapter 3. An independent tester brings a skeptical attitude of professional pessimism, a sense that, if there's any doubt about the observed behavior, they should ask: Is this a defect?
- At the team level, an independent test team reporting to a senior or execu- tive manager may enjoy (once they earn it) more credibility in the organization than a test leader or tester who is part of the programming team. An independ- ent tester who reports to senior management can report his results honestly and without concern for reprisals that might result from pointing out problems in coworkers' or, worse yet, the manager's work. An independent test team often has a separate budget, which helps ensure the proper level of money is spent on tester training, testing tools, test equipment, and so forth. In addition, in some organizations, testers in an independent test team may find it easier to have a career path that leads up into more senior roles in testing.
- Independent test teams are not risk-free. It's possible for the testers and the test team to become isolated. This can take the form of interpersonal isolation from the programmers, the designers, and the project team itself, or it can take

<!-- p.130 --> the form of isolation from the broader view of quality and the business objectives (e.g., obsessive focus on defects, often accompanied by a refusal to accept business prioritization of defects). This leads to communication problems, feelings of alienation and antipathy, a lack of identification with and support for the project goals, spontaneous blame festivals and political backstabbing.
Even well-integrated test teams can suffer problems. Other project stakeholders might come to see the independent test team - rightly or wrongly - as a bottleneck and a source of delay. Some programmers abdicate their responsibility for quality, saying, 'Well, we have this test team now, so why do I need to unit test my code?'
Due to a desire for the benefits of an independent test team, companies sometimes establish them, only to break them up again later. Why does that happen? A common cause is the failure of the test manager to effectively manage the risks of independence listed above. Some test teams succumb to the temptation to adopt a 'no can do' attitude, coming up with reasons why the project should bend to their needs rather than each side being flexible so as to enable project success. Testers take to acting as enforcers of process or as auditors without a proper management mandate and support.
Resentments and pressures build, until at last the organization decides that the independent test team causes more problems than it solves. It's especially important for testers and test managers to understand the mission they serve and the reasons why the organization wants an independent test team. Often, the entire test team must realize that, whether they are part of the project team or independent, they exist to provide a service to the project team.
There is no one right approach to organizing testing. For each project, you must consider whether to use an independent test team, based on the project, the application domain, and the levels of risk, among other factors. As the size, complexity, and criticality of the project increases, it is important to have independence in later levels of testing (like integration test, system test and acceptance test), though some testing is often best done by other people such as project managers, quality managers, developers, business and domain experts or infrastructure or IT operations experts.

**5.1.2 Working as a test leader**
We have seen that the location of a test team within a project organization can vary widely. Similarly there is wide variation in the roles that people within the test team play. Some of these roles occur frequently, some infrequently. Two roles that are found within many test teams are those of the test leader and the tester, though the same people may play both roles at various points during the project. Let's take a look at the work done in these roles, starting with the test leader.
Test leaders tend to be involved in the planning, monitoring, and control of the testing activities and tasks discussed in Section 1.5 on the fundamental test process. At the outset of the project, test leaders, in collaboration with the other stakeholders, devise the test objectives, organizational test policies (if not already in place), test strategies and test plans. They estimate the testing to be done and negotiate with management to acquire the necessary resources.
They recognize when test automation is appropriate and, if it is, they plan the

<!-- p.130 -->

<!-- p.131 -->
- effort, select the tools, and ensure training of the team. They may consult with other groups - e.g., programmers - to help them with their testing. They lead, guide and monitor the analysis, design, implementation and execution of the test cases, test procedures and test suites. They ensure proper configuration management of the testware produced and traceability of the tests to the test basis.
- As test execution comes near, they make sure the test environment is put into place before test execution and managed during test execution. They schedule the tests for execution and then they monitor, measure, control and report on the test progress, the product quality status and the test results, adapting the test plan and compensating as needed to adjust to evolving con- ditions. During test execution and as the project winds down, they write summary reports on test status.
- Sometimes test leaders wear different titles, such as test manager or test coordinator. Alternatively, the test leader role may wind up assigned to a project manager, a development manager or a quality assurance manager.
- (Regarding the first two people on this list, warning bells about independence should be ringing in your head now, in addition to thoughts about how we can ensure that such non-testers gain the knowledge and outlook needed to manage testing.) Whoever is playing the role, expect them to plan, monitor and control the testing work.

#### 5.1.3 Working as a tester
- As with test leaders, projects should include testers at the outset, though it is often the case that project doesn't need a full complement of testers until the test execution period. In the planning and preparation phases of the testing, testers should review and contribute to test plans, as well as analyzing, review- ing and assessing requirements and design specifications. They may be involved in or even be the primary people identifying test conditions and cre- ating test designs, test cases, test procedure specifications and test data, and may automate or help to automate the tests. They often set up the test envi- ronments or assist system administration and network management staff in doing so.
- As test execution begins, the number of testers often increases, starting with the work required to implement tests in the test environment. (They may play such a role on all test levels, even those not under the direct control of the test group; e.g., they might implement unit tests which were designed by program- mers.) Testers execute and log the tests, evaluate the results and document problems found. They monitor the testing and the test environment, often using tools for this task, and often gather performance metrics. Throughout the testing life cycle, they review each other's work, including test specifica- tions, defect reports and test results.

#### 5.1.4 Defining the skills test staff need
- Doing testing properly requires more than defining the right positions and number of people for those positions. Good test teams have the right mix of

<!-- p.132 --> skills based on the tasks and activities they need to carry out, and people outside the test team who are in charge of test tasks need the right skills, too.
People involved in testing need basic professional and social qualifications such as literacy, the ability to prepare and deliver written and verbal reports, the ability to communicate effectively, and so on. Going beyond that, when we think of the skills that testers need, three main areas come to mind:
- Application or business domain: A tester must understand the intended behavior, the problem the system will solve, the process it will automate and so forth, in order to spot improper behavior while testing and recognize the
- 'must work' functions and features.
- Technology: A tester must be aware of issues, limitations and capabilities of the chosen implementation technology, in order to effectively and effi ciently locate problems and recognize the 'likely to fail' functions and features.
- Testing: A tester must know the testing topics discussed in this book - and often more advanced testing topics - in order to effectively and efficiently carry out the test tasks assigned.
- The specific skills in each area and the level of skill required vary by project, organization, application, and the risks involved.
- The set of testing tasks and activities are many and varied, and so too are the skills required, so we often see specialization of skills and separation of roles. For example, due to the special knowledge required in the areas of testing, technology and business domain, respectively, test tool experts may handle automating the regression tests, programmers may perform component and integration tests and users and operators may be involved in acceptance tests.
- We have long advocated pervasive testing, the involvement of people throughout the project team in carrying out testing tasks. Let us close this section, though, on a cautionary note. Software and system companies (e.g., producers of shrink-wrapped software and consumer products) typically overestimate the technology knowledge required to be an effective tester. Businesses that use information technology (e.g., banks and insurance companies) typically overestimate the business domain knowledge needed.
- All types of projects tend to underestimate the testing knowledge required. We have seen a project fail in part because people without proper testing skills tested critical components, leading to the disastrous discovery of fundamental architectural problems later. Most projects can benefit from the participation of professional testers, as amateur testing alone will usually not suffice.

<!-- p.132 -->

<!-- p.133 -->

#### 5.2 TEST PLANS, ESTIMATES AND

#### STRATEGIES

#### 1 Recognize the different levels and objectives of test planning.

#### (Kl)

#### 2 Summarize the purpose and content of the test plan, test

#### design specifi

#### cation and test procedure documents according to [IEEE

#### 829]. (K2)

#### 3 Recall typical factors that influence the effort related to

#### testing. (Kl)

#### 4 Differentiate between two conceptually different estimation

#### approaches:

#### the metrics-based approach and the expert-based approach.

#### (K2)

#### 5 Differentiate between the subject of test planning for a

#### project, for indi

#### vidual test levels (e.g. system test) or specific test targets (e.g.

#### usability

#### test), and for test execution. (K2)

#### 6 List test preparation and execution tasks that need

#### planning. (Kl)

#### 7 Recognize and justify adequate exit criteria for specific test

#### levels and

#### groups of test cases (e.g. for integration testing, acceptance

#### testing or

#### usability testing). (K2)

#### In this section, let's talk about a complicated trio of test topics:

#### plans, estimates and strategies. Plans, estimates and strategies

#### depend on a number of factors, including the level, targets and

#### objectives of the testing we're setting out to do. Writing a plan,

#### preparing an estimate and selecting test strategies tend to

#### happen concurrently and ideally during the planning period for

#### the overall project, though we must ready to revise them as the

#### project proceeds and we gain more information.

#### Let's look closely at how to prepare a test plan, examining

#### issues related to planning for a project, for a test level or phase,

#### for a specific test type and for test execution. We'll examine

#### typical factors that influence the effort related to testing, and see

#### two different estimation approaches: metrics-based and expert-

#### based. We'll discuss selecting test strategies and ways to establish

#### adequate exit criteria for testing. In addition, we'll look at various

#### tasks related to test preparation and execution that need planning.

#### As you read, keep your eyes open for the glossary terms entry

#### criteria, exit criteria, exploratory testing, test approach, test

#### level, test plan, test procedure and test strategy.

#### 5.2.1 The purpose and substance of test plans

#### While people tend to have different definitions of what goes in a

#### test plan, for us a test plan is the project plan for the testing work

#### to be done. It is not a test design specification, a collection of test

<!-- p.134 -->

#### cases or a set of test procedures; in fact, most of our test plans do

#### not address that level of detail.

#### Why do we write test plans? We have three main reasons.

#### First, writing a test plan guides our thinking. We find that if we

#### can explain something in words, we understand it. If not, there's a

#### good chance we don't.
Writing a test plan forces us to confront the challenges that await us and focus our thinking on important topics. In Chapter 2 of Fred Brooks' brilliant and essential book on software engineering management, The Mythical Man-Month, he explains the importance of careful estimation and planning for testing as follows:

#### Failure to allow enough time for system test, in particular, is

#### peculiarly disastrous. Since the delay comes at the end of the

#### schedule, no one is aware of schedule trouble until almost the

#### delivery date [and] delay at this point has unusually severe ...

#### financial repercussions. The project is fully staffed, and cost-per-

#### day is maximum [as are the associated opportunity costs]. It is

#### therefore very important to allow enough system test time in the

#### original schedule.

#### [Brooks, 1995]
We find that using a template when writing test plans helps us remember the important challenges. You can use the IEEE 829 test plan template shown in this chapter, use someone else's template, or create your own template over time.
The test planning process and the plan itself serve as vehicles for communicating with other members of the project team, testers, peers, managers and other stakeholders. This communication allows the test plan to influence the project team and the project team to influence the test plan, especially in the areas of organization-wide testing policies and motivations; test scope, objectives and critical areas to test; project and product risks, resource considerations and constraints; and the testability of the item under test.
You can accomplish this communication through circulation of one or two test plan drafts and through review meetings. Such a draft will include many notes such as the following:
- [To Be Determined: Jennifer: Please tell me what the plan is for releasing the test items into the test lab for each cycle of system test execution?] [Dave - please let me know which version of the test tool will be used for the regression tests of the previous increments.]
As you document the answers to these kinds of questions, the test plan becomes a record of previous discussions and agreements between the testers and the rest of the project team.
The test plan also helps us manage change. During early phases of the project, as we gather more information, we revise our plans. As the project evolves and situations change, we adapt our plans. Written test plans give us a baseline against which to measure such revisions and changes. Furthermore, updating the plan at major milestones helps keep testing aligned with project needs. As we run the tests, we make final adjustments to our plans based on the results. You might not have the time - or the energy - to update your test plans every time a variance occurs, as some projects can be quite dynamic. In Chapter
6 [Black, 2001], we describe a simple approach for documenting variances from the test plan that you can implement using a database or spreadsheet. You can include these change records in a periodic test plan update, as part of a test status report, or as part as an end-of-project test summary.
We've found that it's better to write multiple test plans in some situations.
For example, when we manage both integration and system test levels, those two test execution periods occur at different points in time and have different

<!-- p.135 -->
- objectives. For some systems projects, a hardware test plan and a software test plan will address different techniques and tools as well as different audiences.
- However, since there might be overlap between these test plans, a master test plan that addresses the common elements can reduce the amount of redundant documentation.

#### IEEE 829 STANDARD TEST PLAN TEMPLATE
- Test deliverables
- Test plan identifier
- Test tasks
- Introduction
- Environmental needs
- Test items
- Responsibilities
- Features to be tested
- Staffing and training needs
- Features not to be tested
- Schedule
- Approach
- Risks and contingencies
- Item pass/fail criteria
- Approvals
- Suspension and resumption criteria

#### What to do with your brain while planning tests
- Writing a good test plan is easier than writing a novel, but both tasks require an organized approach and careful thought. In fact, since a good test plan is kept short and focused, unlike some novels, some might argue that it's harder to write a good test plan. Let's look at some of the planning tasks you need to carry out.
- At a high level, you need to consider the purpose served by the testing work.
- In terms of the overall organizational needs, this purpose is referred to vari- ously as the test team's mission or the organization's testing policy. In terms of the specific project, understanding the purpose of testing means knowing the answers to questions such as:
- What is in scope and what is out of scope for this testing effort?
- What are the test objectives?
- What are the important project and product risks? (more on risks in
- Section 5.5).
- What constraints affect testing (e.g., budget limitations, hard deadlines, etc.)?
- What is most critical for this product and project?
- Which aspects of the product are more (or less) testable?
- What should be the overall test execution schedule and how should we decide the order in which to run specific tests? (Product and planning risks, discussed later in this chapter, will influence the answers to these questions.)
- You should then select strategies which are appropriate to the purpose of testing (more on the topic of selecting strategies in a few pages).

<!-- p.136 -->
- In addition, you need to decide how to split the testing work into various levels, as discussed in Chapter 2 (e.g., component, integration, system and acceptance). If that decision has already been made, you need to decide how to best fit your testing work in the level you are responsible for with the testing work done in those other test levels. During the analysis and design of tests, you'll want to reduce gaps and overlap between levels and, during test execution, you'll want to coordinate between the levels. Such details dealing with inter-level coordination are often addressed in the master test plan.
- In addition to integrating and coordinating between test levels, you should also plan to integrate and coordinate all the testing work to be done with the rest of the project. For example, what items must be acquired for the testing?
Are there on-going supply issues, such as with imitation bills (i.e., simulated banknotes) for a financial application such as an ATM? When will the programmers complete work on the system under test? What operations support is required for the test environment? What kind of information must be delivered to the maintenance team at the end of testing?
- Moving down into the details, what makes a plan a plan - rather than a statement of principles, a laundry list of good ideas or a collection of suggestions - is that the author specifies in it who will do what when and (at least in a general way) how. Resources are required to carry out the work. These are often hard decisions that require careful consideration and building a consensus across the team, including with the project manager.
- The entire testing process - from planning through to closure - produces information, some of which you will need to document. How precisely should testers write the test designs, cases and procedures? How much should they leave to the judgment of the tester during test execution, and what are the reproducibility issues associated with this decision? What kinds of templates can testers use for the various documents they'll produce? How do those documents relate to one another? If you intend to use tools for tasks such as test design and execution, as discussed in Chapter 6, you'll need to understand how those tools capture documentation while working on the plan.
- Some information you'll need to gather in the form of raw data and then distill. What metrics to do you intend to use to monitor, control and manage the testing? Which of those metrics - and perhaps other metrics - will you use to report your results? We'll look more closely at possible answers to those questions in Section 5.3, but a good test plan provides answers early in the project.
- Finally, moving back up to a higher level, think about what would be true about the project when the project was ready to start executing tests. What would be true about the project when the project was ready to declare test execution done? At what point can you safely start a particular test level or phase, test suite or test target? When can you finish it? The factors to consider in such decisions are often called 'entry criteria' and 'exit criteria.' For such criteria, typical factors are:
- Acquisition and supply: the availability of staff, tools, systems and other materials required.
- Test items: the state that the items to be tested must be in to start and to finish testing.
- Defects: the number known to be present, the arrival rate, the number pre dicted to remain, and the number resolved.

<!-- p.137 -->
- Tests: the number run, passed, failed, blocked, skipped, and so forth.
- Coverage: the portions of the test basis, the software code or both that have been tested and which have not.
- Quality: the status of the important quality characteristics for the system.
- Money: the cost of finding the next defect in the current level of testing com pared to the cost of finding it in the next level of testing (or in production).
- Risk: the undesirable outcomes that could result from shipping too early
- (such as latent defects or untested areas) - or too late (such as loss of market share).
- When writing exit criteria, we try to remember that a successful project is a balance of quality, budget, schedule and feature considerations. This is even more important when applying exit criteria at the end of the project.

#### 5.2.3 Estimating what testing will involve and what it will cost
- The testing work to be done can often be seen as a subproject within the larger project. So, we can adapt fundamental techniques of estimation for testing. We could start with a work-breakdown structure that identifies the stages, activities and tasks.
- Starting at the highest level, we can break down a testing project into phases using the fundamental test process identified in the ISTQB Syllabus: planning and control; analysis and design; implementation and execution; evaluating exit criteria and reporting; and test closure. Within each phase we identify activities and within each activity we identify tasks and perhaps subtasks. To identify the activities and tasks, we work both forward and backward. When we say we work forward, we mean that we start with the planning activities and then move forward in time step by step, asking, 'Now, what comes next?'
- Working backward means that we consider the risks that we identified during risk analysis (which we'll discuss in Section 5.5). For those risks which you intend to address through testing, ask yourself, 'So, what activities and tasks are required in each stage to carry out this testing?' Let's look at an example of how you might work backward.
- Suppose that you've identified performance as a major area of risk for your product. So, performance testing is an activity in the test execution phase. You now estimate the tasks involved with running a performance test, how long those tasks will take and how many times you'll need to run the performance tests.
- Now, those tests didn't just appear out of thin air: someone had to develop them. So, performance test development entails activities in test analysis, design and implementation. You now estimate the tasks involved in developing a per- formance test, such as writing test scripts and creating test data.
- Typically, performance tests need to be run in a special test environment that is designed to look like the production or field environment, at least in those ways which would affect response time and resource utilization and perform- ance tests need special tools to generate load and check response. So, perform- ance test environment acquisition and configuration is an activity in the test implementation phase. You now estimate tasks involved in acquiring and con- figuring such a test environment, such as simulating performance based on the

<!-- p.138 --> production environment design to look for potential bottlenecks, getting the right hardware, software and tools and setting up hardware, software and tools.
Not everyone knows how to use performance-testing tools or to design performance tests. So, performance-testing training or staffing is an activity in the test planning phase. Depending on the approach you intend to take, you now estimate the time required to identify and hire a performance test professional or to train one or more people in your organization to do the job.
Finally, in many cases a detailed test plan is written for performance testing, due to its differences from other test types. So, performance-testing planning is an activity in the test planning phase. You now estimate the time required to draft, review and finalize a performance test plan.
When you are creating your work-breakdown structure, remember that you will want to use it for both estimation (at the beginning) and monitoring and control (as the project continues). To ensure accuracy of the estimate and precise control, make sure that you subdivide the work finely enough. This means that tasks should be short in duration, say one to three days. If they are much longer - say two weeks - then you run the risk that long and complex subtasks are 'hiding' within the larger task, only to be discovered later. This can lead to nasty surprises during the project.

#### 5.2.4 Estimation techniques
There are two techniques for estimation covered by the ISTQB Foundation
Syllabus. One involves consulting the people who will do the work and other people with expertise on the tasks to be done. The other involves analyzing metrics from past projects and from industry data. Let's look at each in turn.
Asking the individual contributors and experts involves working with experienced staff members to develop a work-breakdown structure for the project.
With that done, you work together to understand, for each task, the effort, duration, dependencies, and resource requirements. The idea is to draw on the collective wisdom of the team to create your test estimate. Using a tool such as
Microsoft Project or a whiteboard and sticky-notes, you and the team can then predict the testing end-date and major milestones. This technique is often called 'bottom up' estimation because you start at the lowest level of the hierarchical breakdown in the work-breakdown structure - the task - and let the duration, effort, dependencies and resources for each task add up across all the tasks.
Analyzing metrics can be as simple or sophisticated as you make it. The simplest approach is to ask, 'How many testers do we typically have per developer on a project?' A somewhat more reliable approach involves classifying the project in terms of size (small, medium or large) and complexity (simple, moderate or complex) and then seeing on average how long projects of a particular size and complexity combination have taken in the past. Another simple and reliable approach we have used is to look at the average effort per test case in similar past projects and to use the estimated number of test cases to estimate the total effort. Sophisticated approaches involve building mathematical models in a spreadsheet that look at historical or industry averages for certain key parameters - number of tests run by tester per day, number of defects found by tester per day, etc. - and then plugging in those parameters to predict

<!-- p.138 -->

<!-- p.139 -->
- duration and effort for key tasks or activities on your project. The tester-to- developer ratio is an example of a top-down estimation technique, in that the entire estimate is derived at the project level, while the parametric technique is bottom-up, at least when it is used to estimate individual tasks or activities.
- We prefer to start by drawing on the team's wisdom to create the work- breakdown structure and a detailed bottom-up estimate. We then apply models and rules of thumb to check and adjust the estimate bottom-up and top-down using past history. This approach tends to create an estimate that is both more accurate and more defensible than either technique by itself.
- Even the best estimate must be negotiated with management. Negotiating sessions exhibit amazing variety, depending on the people involved. However, there are some classic negotiating positions. It's not unusual for the test leader or manager to try to sell the management team on the value added by the testing or to alert management to the potential problems that would result from not testing enough. It's not unusual for management to look for smart ways to accelerate the schedule or to press for equivalent coverage in less time or with fewer resources. In between these positions, you and your colleagues can reach compromise, if the parties are willing. Our experience has been that successful negotiations about estimates are those where the focus is less on winning and losing and more about figuring out how best to balance competing pressures in the realms of quality, schedule, budget and features.

**5.2.5 Factors affecting test effort**
- Testing is a complex endeavor on many projects and a variety of factors can influence it. When creating test plans and estimating the testing effort and schedule, you must keep these factors in mind or your plans and estimates will deceive you at the beginning of the project and betray you at the middle or end.
- The test strategies or approaches you pick will have a major influence on the testing effort. This factor is so influential that we'll come back to it in Section
- 5.2.6. In this section, let's look at factors related to the product, the process and the results of testing.
- Product factors start with the presence of sufficient project documentation so that the testers can figure out what the system is, how it is supposed to work and what correct behavior looks like. In other words, adequate and high-quality information about the test basis will help us do a better, more efficient job of defining the tests.
- The importance of non-functional quality characteristics such as usability, reliability, security, performance, and so forth also influences the testing effort.
- These test targets can be expensive and time consuming.
- Complexity is another major product factor. Examples of complexity consid- erations include:
- The difficulty of comprehending and correctly handling the problem the system is being built to solve (e.g., avionics and oil exploration software);
- The use of innovative technologies, especially those long on hyperbole and short on proven track records;
- The need for intricate and perhaps multiple test configurations, especially when these rely on the timely arrival of scarce software, hardware and other supplies;

<!-- p.140 -->
- The prevalence of stringent security rules, strictly regimented processes or other regulations;
- The geographical distribution of the team, especially if the team crosses time-zones (as many outsourcing efforts do).
While good project documentation is a positive factor, it's also true that having to produce detailed documentation, such as meticulously specified test cases, results in delays. During test execution, having to maintain such detailed documentation requires lots of effort, as does working with fragile test data that must be maintained or restored frequently during testing.
Finally, increasing the size of the product leads to increases in the size of the project and the project team. Increases in the project and project team increases the difficulty of predicting and managing them. This leads to the disproportionate rate of collapse of large projects.
Process factors include the availability of test tools, especially those that reduce the effort associated with test execution, which is on the critical path for release. On the development side, debugging tools and a dedicated debugging environment (as opposed to debugging in the test environment) also reduce the time required to complete testing.
The life cycle itself is an influential process factor, as the V-model tends to be more fragile in the face of late change while incremental models tend to have high regression testing costs. Process maturity, including test process maturity, is another factor, especially the implication that mature processes involve carefully managing change in the middle and end of the project, which reduces test execution cost.
Time pressure is another factor to be considered. Pressure should not be an excuse to take unwarranted risks. However, it is a reason to make careful, considered decisions and to plan and re-plan intelligently throughout the process, which is another hallmark of mature processes.
People execute the process, and people factors are as important or more important than any other. Indeed, even when many troubling things are true about a project, an excellent team can often make good things happen on the project and in testing. Important people factors include the skills of the individuals and the team as a whole, and the alignment of those skills with the project's needs. Since a project team is a team, solid relationships, reliable execution of agreed-upon commitments and responsibilities and a determination to work together towards a common goal are important. This is especially important for testing, where so much of what we test, use, and produce either comes from, relies upon or goes to people outside the testing group. Because of the importance of trusting relationships and the lengthy learning curves involved in software and system engineering, the stability of the project team is an important people factor, too.
The test results themselves are important in the total amount of test effort during test execution. The delivery of good-quality software at the start of test execution and quick, solid defect fixes during test execution prevents delays in the test execution process. A defect, once identified, should not have to go through multiple cycles of fix/retest/re-open, at least not if the initial estimate is going to be held to.
You probably noticed from this list that we included a number of factors outside the scope and control of the test leader or manager. Indeed, events that

<!-- p.141 -->
- occur before or after testing can bring these factors about. For this reason, it's important that testers, especially test leaders or managers, be attuned to the overall context in which they operate. Some of these contextual factors result in specific project risks for testing, which should be addressed in the test plan.
- Project risks are discussed in more detail in Section 5.5.

**5.2.6 Test approaches or strategies**
- The choice of test approaches or strategies is one powerful factor in the success of the test effort and the accuracy of the test plans and estimates. This factor is under the control of the testers and test leaders. Of course, having choices also means that you can make mistakes, so we'll talk about how to pick the right test strategies in a minute. First, though, let's survey the major types of test strate- gies that are commonly found.1
- Analytical: For example, the risk-based strategy involves performing a risk analysis using project documents and stakeholder input, then planning, esti mating, designing, and prioritizing the tests based on risk. (We'll talk more about risk analysis later in this chapter.) Another analytical test strategy is the requirements-based strategy, where an analysis of the requirements spec ification forms the basis for planning, estimating and designing tests.
- Analytical test strategies have in common the use of some formal or infor mal analytical technique, usually during the requirements and design stages of the project.
- Model-based: For example, you can build mathematical models for loading and response for e-commerce servers, and test based on that model. If the behavior of the system under test conforms to that predicted by the model, the system is deemed to be working. Model-based test strategies have in common the creation or selection of some formal or informal model for critical system behaviors, usually during the requirements and design stages of the project.
- Methodical: For example, you might have a checklist that you have put together over the years that suggests the major areas of testing to run or you might follow an industry-standard for software quality, such as ISO 9126, for your outline of major test areas. You then methodically design, implement and execute tests following this outline. Methodical test strategies have in common the adherence to a pre-planned, systematized approach that has been developed in-house, assembled from various concepts developed in- house and gathered from outside, or adapted significantly from outside ideas and may have an early or late point of involvement for testing.
- Process- or standard-compliant: For example, you might adopt the IEEE 829 standard for your testing, using books such as [Craig, 2002] or [Drabick,
- 2004] to fill in the methodological gaps. Alternatively, you might adopt one of the agile methodologies such as Extreme Programming. Process- or stan dard-compliant strategies have in common reliance upon an externally developed approach to testing, often with little - if any - customization and may have an early or late point of involvement for testing.
- 1 The catalog of testing strategies that has been included in the ISTQB Foundation Syllabus grew out of an email discussion between Rex Black, Ross Collard, Kathy Iberle and Cem Kaner. We thank them for their thought-provoking comments.

<!-- p.142 -->
- Dynamic: For example, you might create a lightweight set of testing guide lines that focus on rapid adaptation or known weaknesses in software.
Dynamic strategies, such as exploratory testing, have in common concentrat ing on finding as many defects as possible during test execution and adapt ing to the realities of the system under test as it is when delivered, and they typically emphasize the later stages of testing. See, for example, the attackbased approach of [Whittaker, 2002] and [Whittaker, 2003] and the exploratory approach of [Kaner et al., 2002].
- Consultative or directed: For example, you might ask the users or develop ers of the system to tell you what to test or even rely on them to do the testing. Consultative or directed strategies have in common the reliance on a group of non-testers to guide or perform the testing effort and typically emphasize the later stages of testing simply due to the lack of recognition of the value of early testing.
- Regression-averse: For example, you might try to automate all the tests of system functionality so that, whenever anything changes, you can re-run every test to ensure nothing has broken. Regression-averse strategies have in common a set of procedures - usually automated - that allow them to detect regression defects. A regression-averse strategy may involve automating functional tests prior to release of the function, in which case it requires early testing, but sometimes the testing is almost entirely focused on testing func tions that already have been released, which is in some sense a form of postrelease test involvement.
Some of these strategies are more preventive, others more reactive. For example, analytical test strategies involve upfront analysis of the test basis, and tend to identify problems in the test basis prior to test execution. This allows the early - and cheap - removal of defects. That is a strength of preventive approaches.
Dynamic test strategies focus on the test execution period. Such strategies allow the location of defects and defect clusters that might have been hard to anticipate until you have the actual system in front of you. That is a strength of reactive approaches.
Rather than see the choice of strategies, particularly the preventive or reactive strategies, as an either/or situation, we'll let you in on the worst-kept secret of testing (and many other disciplines): There is no one best way. We suggest that you adopt whatever test approaches make the most sense in your particular situation, and feel free to borrow and blend.
How do you know which strategies to pick or blend for the best chance of success? There are many factors to consider, but let us highlight a few of the most important:
- Risks: Testing is about risk management, so consider the risks and the level of risk. For a well-established application that is evolving slowly, regression is an important risk, so regression-averse strategies make sense. For a new application, a risk analysis may reveal different risks if you pick a risk-based analytical strategy.
- Skills: Strategies must not only be chosen, they must also be executed. So, you have to consider which skills your testers possess and lack. A standardcompliant strategy is a smart choice when you lack the time and skills in your team to create your own approach.

<!-- p.143 -->
- Objectives: Testing must satisfy the needs of stakeholders to be successful.
- If the objective is to find as many defects as possible with a minimal amount of up-front time and effort invested - for example, at a typical independent test lab - then a dynamic strategy makes sense.
- Regulations: Sometimes you must satisfy not only stakeholders, but also reg ulators. In this case, you may need to devise a methodical test strategy that satisfies these regulators that you have met all their requirements.
- Product: Some products such as weapons systems and contract-development software tend to have well-specified requirements. This leads to synergy with a requirements-based analytical strategy.
- Business: Business considerations and business continuity are often impor tant. If you can use a legacy system as a model for a new system, you can use a model-based strategy.
- We mentioned above that a good team can sometimes triumph over a situa- tion where materials, process and delaying factors are ranged against its success. However, talented execution of an unwise strategy is the equivalent of going very fast down a highway in the wrong direction. Therefore, you must make smart choices in terms of testing strategies. Furthermore, you must choose testing strategies with an eye towards the factors mentioned earlier, the schedule, budget, and feature constraints of the project and the realities of the organization and its politics.

#### 5.3 TEST PROGRESS MONITORING AND

#### CONTROL

#### 1 Recall common metrics used for monitoring test preparation

#### and execu

#### tion. (Kl)

#### 2 Understand and interpret test metrics for test reporting and

#### test control

#### (e.g., defects found and fixed and tests passed and failed).

#### (K2)

#### 3 Summarize the purpose and content of the test summary

#### report docu

#### ment according to [IEEE 829]. (K2)
- In this section, we'll review techniques and metrics that are commonly used for monitoring test preparation and execution. We'll focus especially on the use and interpretation of such test metrics for reporting, controling and analyzing the test effort, including those based on defects and those based on test data.
- We'll also look at options for reporting test status using such metrics and other information.
- As you read, remember to watch for the glossary terms defect density, failure

#### rate, test control, test coverage, test monitoring and test report.

<!-- p.144 -->

#### 5.3.1 Monitoring the progress of test activities
Having developed our plans, defined our test strategies and approaches and estimated the work to be done, we must now track our testing work as we carry it out. Test monitoring can serve various purposes during the project, including the following:
- Give the test team and the test manager feedback on how the testing work is going, allowing opportunities to guide and improve the testing and the project.
- Provide the project team with visibility about the test results.
- Measure the status of the testing, test coverage and test items against the exit criteria to determine whether the test work is done.
- Gather data for use in estimating future test efforts.
Especially for small projects, the test leader or a delegated person can gather test progress monitoring information manually using documents, spreadsheets and simple databases. When working with large teams, distributed projects and long-term test efforts, we find that the efficiency and consistency of data collection is aided by the use of automated tools (see Chapter 6).
One way to gather test progress information is to use the IEEE 829 test log template. While much of the information related to logging events can be usefully captured in a document, we prefer to capture the test-by-test information in spreadsheets (see Figure 5.1).

#### IEEE 829 STANDARD: TEST LOG TEMPLATE
- Activity and event entries (execution
Test log identifier
- description, procedure results,
Description (items being tested,
- environmental information, environment in which the testing is
- anomalous events, incident report conducted)
- identifiers)
In Figure 5.1, columns A and B show the test ID and the test case or test suite name. The state of the test case is shown in column C ('Warn' indicates a test that resulted in a minor failure). Column D shows the tested configuration, where the codes A, B and C correspond to test environments described in detail in the test plan. Columns E and F show the defect (or bug) ID number (from the defect-tracking database) and the risk priority number of the defect (ranging from 1, the worst, to 25, the least risky). Column G shows the initials of the tester who ran the test. Columns H through L capture data for each test related to dates, effort and duration (in hours). We have metrics for planned and actual effort and dates completed which would allow us to summarize progress against the planned schedule and budget. This spreadsheet can also be summarized in terms of the percentage of tests which have been run and the percentage of tests which have passed and failed.

<!-- p.145 -->
- Figure 5.1 might show a snapshot of test progress during the test execution period, or perhaps even at test closure if it were deemed acceptable to skip some of the tests. During the analysis, design and implementation of the tests, such a worksheet would show the state of the tests in terms of their state of development.
- In addition to test case status, it is also common to monitor test progress during the test execution period by looking at the number of defects found and fixed. Figure 5.2 shows a graph that plots the total number of defects opened and closed over the course of the test execution so far.
- It also shows the planned test period end date and the planned number of defects that will be found. Ideally, as the project approaches the planned end date, the total number of defects opened will settle in at the predicted number and the total number of defects closed will converge with the total number opened. These two outcomes tell us that we have found enough defects to feel comfortable that we're done testing, that we have no reason to think many more defects are lurking in the product, and that all known defects have been resolved.
- Charts such as Figure 5.2 can also be used to show failure rates or defect density. When reliability is a key concern, we might be more concerned with the frequency with which failures are observed than with how many defects are causing the failures. In organizations that are looking to produce ultra-reliable

<!-- p.146 --> software, they may plot the number of unresolved defects normalized by the size of the product, either in thousands of source lines of code (KSLOC), function points (FP) or some other metric of code size. Once the number of unresolved defects falls below some predefined threshold - for example, three per million lines of code - then the product may be deemed to have met the defect density exit criteria.
Measuring test progress based on defects found and fixed is common and useful - if used with care. Avoid using defect metrics alone, as it is possible to achieve a flat defect find rate and to fix all the known defects by stopping any further testing, by deliberately impeding the reporting of defects and by allowing programmers to reject, cancel, or close defect reports without any independent review.
That said, test progress monitoring techniques vary considerably depending on the preferences of the testers and stakeholders, the needs and goals of the project, regulatory requirements, time and money constraints and other factors.
In addition to the kinds of information shown in the IEEE 829 Test Log
Template, Figures 5.1 and Figure 5.2, other common metrics for test progress monitoring include:
- The extent of completion of test environment preparation;
- The extent of test coverage achieved, measured against requirements, risks, code, configurations or other areas of interest;
- The status of the testing (including analysis, design and implementation)
compared to various test milestones;
- The economics of testing, such as the costs and benefits of continuing test execution in terms of finding the next defect or running the next test.

<!-- p.146 -->

<!-- p.147 -->
- As a complementary monitoring technique, you might assess the subjective level of confidence the testers have in the test items. However, avoid making important decisions based on subjective assessments alone, as people's impres- sions have a way of being inaccurate and colored by bias.

#### 5.3.2 Reporting test status
- Test progress monitoring is about gathering detailed test data; reporting test status is about effectively communicating our findings to other project stake- holders. As with test progress monitoring, in practice there is wide variability observed in how people report test status, with the variations driven by the pref- erences of the testers and stakeholders, the needs and goals of the project, reg- ulatory requirements, time and money constraints and limitations of the tools available for test status reporting. Often variations or summaries of the metrics used for test progress monitoring, such as Figure 5.1 and Figure 5.2, are used for test status reporting, too. Regardless of the specific metrics, charts and reports used, test status reporting is about helping project stakeholders under- stand the results of a test period, especially as it relates to key project goals and whether (or when) exit criteria were satisfied.
- In addition to notifying project stakeholders about test results, test status reporting is often about enlightening and influencing them. This involves ana- lyzing the information and metrics available to support conclusions, recommen- dations, and decisions about how to guide the project forward or to take other actions. For example, we might estimate the number of defects remaining to be discovered, present the costs and benefits of delaying a release date to allow for further testing, assess the remaining product and project risks and offer an opinion on the confidence the stakeholders should have in the quality of the system under test.
- You should think about test status reporting during the test planning and preparation periods, since you will often need to collect specific metrics during and at the end of a test period to generate the test status reports in an effective and efficient fashion. The specific data you'll want to gather will depend on your specific reports, but common considerations include the following:
- How will you assess the adequacy of the test objectives for a given test level and whether those objectives were achieved?
- How will you assess the adequacy of the test approaches taken and whether they support the achievement of the project's testing goals?
- How will you assess the effectiveness of the testing with respect to these objectives and approaches?
- For example, if you are doing risk-based testing, one main test objective is to subject the important product risks to the appropriate extent of testing. Table
- 5.1 shows an example of a chart that would allow you to report your test cover- age and unresolved defects against the main product risk areas you identified in your risk analysis. If you are doing requirements-based testing, you could measure coverage in terms of requirements or functional areas instead of risks.
- On some projects, the test team must create a test summary report. Such a report, created either at a key milestone or at the end of a test level, describes the results of a given level or phase of testing. The IEEE 829 Standard Test

<!-- p.148 -->
Summary Report Template provides a useful guideline for what goes into such a report. In addition to including the kind of charts and tables shown earlier, you might discuss important events (especially problematic ones) that occurred during testing, the objectives of testing and whether they were achieved, the test strategy followed and how well it worked, and the overall effectiveness of the test effort.
- I E E E 829 STANDARD:
- TEST SUMMARY REPORT TEMPLATE
- Evaluation
Test summary report identifier
- Summary of activities
Summary
- Approvals
Variances
Comprehensive assessment
Summary of results

#### 5.3.3 Test control
Projects do not always unfold as planned. In fact, any human endeavor more complicated than a family picnic is likely to vary from plan. Risks become occurrences. Stakeholder needs evolve. The world around us changes. When plans and reality diverge, we must act to bring the project back under control.
In some cases, the test findings themselves are behind the divergence; for example, suppose the quality of the test items proves unacceptably bad and delays test progress. In other cases, testing is affected by outside events; for example, testing can be delayed when the test items show up late or the test environment is unavailable. Test control is about guiding and corrective actions to try to achieve the best possible outcome for the project.
The specific corrective or guiding actions depend, of course, on what we are trying to control. Consider the following hypothetical examples:
- A portion of the software under test will be delivered late, after the planned test start date. Market conditions dictate that we cannot change the release

<!-- p.149 -->

#### date. Test control might involve re-prioritizing the tests so

#### that we start testing against what is available now.
- For cost reasons, performance testing is normally run on

#### weekday evenings during off-hours in the production

#### environment. Due to unanticipated high demand for your

#### products, the company has temporarily adopted an evening shift

#### that keeps the production environment in use 18 hours a day,

#### five days a week. Test control might involve rescheduling the

#### performance tests for the weekend.

#### While these examples show test control actions that affect

#### testing, the project team might also have to take other actions that

#### affect others on the project. For example, suppose that the test

#### completion date is at risk due to a high number of defect fixes that

#### fail confirmation testing in the test environment. In this case, test

#### control might involve requiring the programmers making the fixes

#### to thoroughly retest the fixes prior to checking them in to the code

#### repository for inclusion in a test build.

#### 5.4 CONFIGURATION MANAGEMENT

#### 1 Summarize how configuration management supports

#### testing. (K2)

#### In this brief section, we'll look at how configuration management

#### relates to and supports testing. You will come across the glossary

#### terms configuration management and version control.

#### Configuration management is a topic that often perplexes new

#### practitioners, but, if you ever have the bad luck to work as a tester

#### on a project where this critical activity is handled poorly, you'll

#### never forget how important it is. Briefly put, configuration

#### management is in part about determining clearly what the items are

#### that make up the software or system. These items include source

#### code, test scripts, third-party software, hardware, data and both

#### development and test documentation. Configuration management

#### is also about making sure that these items are managed carefully,

#### thoroughly and attentively throughout the entire project and

#### product life cycle.

#### Configuration

#### management

#### has

#### a

#### number

#### of

#### important

#### implications for testing. For one thing, it allows the testers to

#### manage their testware and test results using the same configuration

#### management mechanisms, as if they were as valuable as the source

#### code and documentation for the system itself - which of course

#### they are.

#### For another thing, configuration management supports the

#### build process, which is essential for delivery of a test release into

#### the test environment. Simply sending Zip archives by e-mail will not

#### suffice, because there are too many opportunities for such archives

#### to become polluted with undesirable contents or to harbor left-over

#### previous versions of items. Especially in later phases of testing, it is

#### critical to have a solid, reliable way of delivering test items that work

#### and are the proper version.

<!-- p.150 -->

#### Last but not least, configuration management allows us to map

#### what is being tested to the underlying files and components that

#### make it up. This is absolutely critical. For example, when we report

#### defects, we need to report them against something, something which

#### is version controlled. If it's not clear what we found the defect in,

#### the programmers will have a very tough time of finding the defect in

#### order to fix it. For the kind of test reports discussed earlier to have

#### any meaning, we must be able to trace the test results back to what

#### exactly we tested.

#### Ideally, when testers receive an organized, version-controlled test

#### release from a change-managed source code repository, it is

#### accompanied by a test item trans-mittal report or release notes.

#### [IEEE 829] provides a useful guideline for what goes into such a

#### report. Release notes are not always so formal and do not always

#### contain all the information shown.

#### While our description was brief, configuration management is a

#### topic that is as complex as test environment management. So,

#### advanced planning is critical to making this work. During the

#### project planning stage - and perhaps as part of your own test plan -

#### make sure that configuration management procedures and tools are

#### selected. As the project proceeds, the configuration process and

#### mechanisms must be implemented, and the key interfaces to the

#### rest of the development process should be documented. Come test

#### execution time, this will allow you and the rest of the project team to

#### avoid nasty surprises like testing the wrong software, receiving

#### uninstallable builds and reporting irreproducible defects against

#### versions of code that don't exist anywhere but in the test

#### environment.

#### IEEE 829 STANDARD: TEST

#### ITEM TRANSMITTAL REPORT TEMPLATE
Transmittal report identifier
Transmitted items
Location
Status
Approvals

#### 5.5 RISK AND TESTING

#### 1 Describe a risk as a possible problem that would threaten

#### the achieve

#### ment of one or more stakeholders' project objectives. (K2)

#### 2 Remember that risks are determined by likelihood (of

#### happening) and

#### impact (harm resulting if it does happen). (Kl)

#### 3 Distinguish between the project and product risks. (K2)

#### 4 Recognize typical product and project risks. (Kl)

#### 5 Describe, using examples, how risk analysis and risk

#### management may

#### be used for test planning. (K2)

<!-- p.151 -->
- This section covers a topic that we believe is critical to testing: risk. Let's look closely at risks, the possible problems that might endanger the objectives of the project stakeholders. We'll discuss how to determine the level of risk using like- lihood and impact. We'll see that there are risks related to the product and risks related to the project, and look at typical risks in both categories. Finally - and most important - we'll look at various ways that risk analysis and risk manage- ment can help us plot a course for solid testing
- As you read this section, make sure to attend carefully to the glossary terms

#### product risk, project risk, risk and risk-based testing.

**5.5.1 Risks and levels of risk**
- Risk is a word we all use loosely, but what exactly is risk? Simply put, it's the possibility of a negative or undesirable outcome. In the future, a risk has some likelihood between 0% and 100%; it is a possibility, not a certainty. In the past, however, either the risk has materialized and become an outcome or issue or it has not; the likelihood of a risk in the past is either 0% or 100%.
- The likelihood of a risk becoming an outcome is one factor to consider when thinking about the level of risk associated with its possible negative conse- quences. The more likely the outcome is, the worse the risk. However, likeli- hood is not the only consideration.
- For example, most people are likely to catch a cold in the course of their lives, usually more than once. The typical healthy individual suffers no serious consequences. Therefore, the overall level of risk associated with colds is low for this person. But the risk of a cold for an elderly person with breathing diffi- culties would be high. The potential consequences or impact is an important consideration affecting the level of risk, too.
- Remember that in Chapter 1 we discussed how system context, and espe- cially the risk associated with failures, influences testing. Here, we'll get into more detail about the concept of risks, how they influence testing, and specific ways to manage risk.
- We can classify risks into project risks (factors relating to the way the work is carried out, i.e. the test project) and product risks (factors relating to what is produced by the work, i.e. the thing we are testing). We will look at product risks first.

**5.5.2 Product risks**
- You can think of a product risk as the possibility that the system or software might fail to satisfy some reasonable customer, user, or stakeholder expecta- tion. (Some authors refer to 'product risks' as 'quality risks' as they are risks to the quality of the product.) Unsatisfactory software might omit some key func- tion that the customers specified, the users required or the stakeholders were promised. Unsatisfactory software might be unreliable and frequently fail to behave normally. Unsatisfactory software might fail in ways that cause financial or other damage to a user or the company that user works for. Unsatisfactory software might have problems related to a particular quality characteristic, which might not be functionality, but rather security, reliability, usability, main- tainability or performance.

<!-- p.152 -->
- Risk-based testing is the idea that we can organize our testing efforts in a way that reduces the residual level of product risk when the system ships. Riskbased testing uses risk to prioritize and emphasize the appropriate tests during test execution, but it's about more than that. Risk-based testing starts early in the project, identifying risks to system quality and using that knowledge of risk to guide testing planning, specification, preparation and execution. Risk-based testing involves both mitigation - testing to provide opportunities to reduce the likelihood of defects, especially high-impact defects - and contingency - testing to identify work-arounds to make the defects that do get past us less painful.
Risk-based testing also involves measuring how well we are doing at finding and removing defects in critical areas, as was shown in Table 5.1. Risk-based testing can also involve using risk analysis to identify proactive opportunities to remove or prevent defects through non-testing activities and to help us select which test activities to perform.
- Mature test organizations use testing to reduce the risk associated with delivering the software to an acceptable level [Beizer, 1990], [Hetzel, 1988]. In the middle of the 1990s, a number of testers, including us, started to explore various techniques for risk-based testing. In doing so, we adapted well-accepted risk management concepts to software testing. Applying and refining risk assessment and management techniques are discussed in [Black, 2001] and [Black,
2004]. For two alternative views, see Chapter 11 of [Pol et al., 2002] and Chapter
2 of [Craig, 2002]. The origin of the risk-based testing concept can be found in
Chapter 1 of [Beizer, 1990] and Chapter 2 of [Hetzel, 1988].
Risk-based testing starts with product risk analysis. One technique for risk analysis is a close reading of the requirements specification, design specifications, user documentation and other items. Another technique is brainstorming with many of the project stakeholders. Another is a sequence of one-on-one or small-group sessions with the business and technology experts in the company.
Some people use all these techniques when they can. To us, a team-based approach that involves the key stakeholders and experts is preferable to a purely document-based approach, as team approaches draw on the knowledge, wisdom and insight of the entire team to determine what to test and how much.
While you could perform the risk analysis by asking, 'What should we worry about?' usually more structure is required to avoid missing things. One way to provide that structure is to look for specific risks in particular product risk categories. You could consider risks in the areas of functionality, localization, usability, reliability, performance and supportability. Alternatively, you could use the quality characteristics and sub-characteristics from ISO 9126 (introduced in Chapter 1), as each sub-characteristic that matters is subject to risks that the system might have troubles in that area. You might have a checklist of typical or past risks that should be considered. You might also want to review the tests that failed and the bugs that you found in a previous release or a similar product. These lists and reflections serve to jog the memory, forcing you to think about risks of particular kinds, as well as helping you structure the documentation of the product risks.
- When we talk about specific risks, we mean a particular kind of defect or failure that might occur. For example, if you were testing the calculator utility that is bundled with Microsoft Windows, you might identify 'incorrect calculation' as a specific risk within the category of functionality. However, this is too

<!-- p.153 -->
- broad. Consider incorrect addition. This is a high-impact kind of defect, as everyone who uses the calculator will see it. It is unlikely, since addition is not a complex algorithm. Contrast that with an incorrect sine calculation. This is a low-impact kind of defect, since few people use the sine function on the
- Windows calculator. It is more likely to have a defect, though, since sine func- tions are hard to calculate.
- After identifying the risk items, you and, if applicable, the stakeholders, should review the list to assign the likelihood of problems and the impact of problems associated with each one. There are many ways to go about this assignment of likelihood and impact. You can do this with all the stakeholders at once. You can have the business people determine impact and the technical people determine likelihood, and then merge the determinations. Either way, the reason for identifying risks first and then assessing their level, is that the risks are relative to each other.
- The scales used to rate likelihood and impact vary. Some people rate them high, medium and low. Some use a 1-10 scale. The problem with a 1-10 scale is that it's often difficult to tell a 2 from a 3 or a 7 from an 8, unless the differences between each rating are clearly defined. A five-point scale (very high, high, medium, low and very low) tends to work well.
- Given two classifications of risk levels, likelihood and impact, we have a problem, though: We need a single, aggregate risk rating to guide our testing effort. As with rating scales, practices vary. One approach is to convert each risk classification into a number and then either add or multiply the numbers to cal- culate a risk priority number. For example, suppose a particular risk has a high likelihood and a medium impact. The risk priority number would then be 6 (2 times 3).
- Armed with a risk priority number, we can now decide on the various risk- mitigation options available to us. Do we use formal training for programmers or analysts, rely on cross-training and reviews or assume they know enough? Do we perform extensive testing, cursory testing or no testing at all? Should we ensure unit testing and system testing coverage of this risk? These options and more are available to us.
- As you go through this process, make sure you capture the key information in a document. We're not fond of excessive documentation but this quantity of infor- mation simply cannot be managed in your head. We recommend a lightweight table like the one shown in Table 5.2; we usually capture this in a spreadsheet.
- Let's finish this section with two quick tips about product risk analysis. First, remember to consider both likelihood and impact. While it might make you feel like a hero to find lots of defects, testing is also about building confidence in key

<!-- p.154 --> functions. We need to test the things that probably won't break but would be catastrophic if they did.
Second, risk analyses, especially early ones, are educated guesses. Make sure that you follow up and revisit the risk analysis at key project milestones.
For example, if you're following a V-model, you might perform the initial analysis during the requirements phase, then review and revise it at the end of the design and implementation phases, as well as prior to starting unit test, integration test, and system test. We also recommend revisiting the risk analysis during testing. You might find you have discovered new risks or found that some risks weren't as risky as you thought and increased your confidence in the risk analysis.

**5.5.3 Project risks**
We just discussed the use of testing to manage risks to product quality.
However, testing is an activity like the rest of the project and thus it is subject to risks that endanger the project. To deal with the project risks that apply to testing, we can use the same concepts we apply to identifying, prioritizing and managing product risks.
Remembering that a risk is the possibility of a negative outcome, what project risks affect testing? There are direct risks such as the late delivery of the test items to the test team or availability issues with the test environment. There are also indirect risks such as excessive delays in repairing defects found in testing or problems with getting professional system administration support for the test environment.
Of course, these are merely four examples of project risks; many others can apply to your testing effort. To discover these risks, ask yourself and other project participants and stakeholders, 'What could go wrong on the project to delay or invalidate the test plan, the test strategy and the test estimate? What are unacceptable outcomes of testing or in testing? What are the likelihoods and impacts of each of these risks?' You can see that this process is very much like the risk analysis process for products. Checklists and examples can help you identify test project risks [Black, 2004].
For any risk, product or project, you have four typical options:
- Mitigate: Take steps in advance to reduce the likelihood (and possibly the impact) of the risk.
- Contingency: Have a plan in place to reduce the impact should the risk become an outcome.
- Transfer: Convince some other member of the team or project stakeholder to reduce the likelihood or accept the impact of the risk.
- Ignore: Do nothing about the risk, which is usually a smart option only when there's little that can be done or when the likelihood and impact are low.
There is another typical risk-management option, buying insurance, which is not usually pursued for project or product risks on software projects, though it is not unheard of.

<!-- p.154 -->

<!-- p.155 -->
- Here are some typical risks along with some options for managing them.
- Logistics or product quality problems that block tests: These can be miti gated through careful planning, good defect triage and management, and robust test design.
- Test items that won't install in the test environment: These can be mitigated through smoke (or acceptance) testing prior to starting test phases or as part of a nightly build or continuous integration. Having a defined uninstall process is a good contingency plan.
- Excessive change to the product that invalidates test results or requires updates to test cases, expected results and environments: These can be mit igated through good change-control processes, robust test design and light weight test documentation. When severe incidents occur, transference of the risk by escalation to management is often in order.
- Insufficient or unrealistic test environments that yield misleading results:
- One option is to transfer the risks to management by explaining the limits on test results obtained in limited environments. Mitigation - sometimes com plete alleviation - can be achieved by outsourcing tests such as performance tests that are particularly sensitive to proper test environments.
- Here are some additional risks to consider and perhaps to manage:
- Organizational issues such as shortages of people, skills or training, problems with communicating and responding to test results, bad expec tations of what testing can achieve and complexity of the project team or organization.
- Supplier issues such as problems with underlying platforms or hardware, failure to consider testing issues in the contract or failure to properly respond to the issues when they arise.
- Technical problems related to ambiguous, conflicting or unprioritized requirements, an excessively large number of requirements given other project constraints, high system complexity and quality problems with the design, the code or the tests.
- There may be other risks that apply to your project and not all projects are subject to the same risks. See Chapter 2 of [Black, 2001], Chapters 6 and 7 of
- [Black, 2004] and Chapter 3 of [Craig, 2002] for a discussion on managing project risks during testing and in the test plan.
- Finally, don't forget that test items can also have risks associated with them.
- For example, there is a risk that the test plan will omit tests for a functional area or that the test cases do not exercise the critical areas of the system.

#### 5.5.4 Tying it all together for risk management
- We can deal with test-related risks to the project and product by applying some straightforward, structured risk management techniques. The first step is to assess or analyze risks early in the project. Like a big ocean liner, projects, espe- cially large projects, require steering well before the iceberg is in plain sight. By using a test plan template like the IEEE 829 template shown earlier, you can remind yourself to consider and manage risks during the planning phase.

<!-- p.156 -->
It's worth repeating here that early risk analyses are educated guesses.
Some of those guesses will be wrong. Make sure that you plan to re-assess and adjust your risks at regular intervals in the project and make appropriate course corrections to the testing or the project itself.
One common problem people have when organizations first adopt riskbased testing is a tendency to be excessively alarmed by some of the risks once they are clearly articulated. Do not confuse impact with likelihood or vice versa.
You should manage risks appropriately, based on likelihood and impact. Triage the risks by understanding how much of your overall effort can be spent dealing with them.
It's very important to maintain a sense of perspective, a focus on the point of the exercise. As with life, the goal of risk-based testing should not be - cannot practically be - a risk-free project. What we can accomplish with risk-based testing is the marriage of testing with best practices in risk management to achieve a project outcome that balances risks with quality, features, budget and schedule.

#### 5.6 INCIDENT MANAGEMENT

#### 1 Recognize the content of the [IEEE 829] incident report.

#### (Kl)

#### 2 Write an incident report covering the observation of a

#### failure during

#### testing. (K3)
Let's wind down this chapter on test management with an important subject:
how we can document and manage the incidents that occur during test execution. We'll look at what topics we should cover when reporting incidents and defects. At the end of this section, you'll be ready to write a thorough incident report.
Keep your eyes open for the only Syllabus term in this section, incident

#### logging.

**5.6.1 What are incident reports for and how do I write good**

**ones?**
When running a test, you might observe actual results that vary from expected results. This is not a bad thing - one of the major goals of testing is to find problems. Different organizations have different names to describe such situations.
Commonly, they're called incidents, bugs, defects, problems or issues.
To be precise, we sometimes draw a distinction between incidents on the one hand and defects or bugs on the other. An incident is any situation where the system exhibits questionable behavior, but often we refer to an incident as a defect only when the root cause is some problem in the item we're testing.
Other causes of incidents include misconfiguration or failure of the test environment, corrupted test data, bad tests, invalid expected results and tester

<!-- p.157 -->
- mistakes. (However, in some cases the policy is to classify as a defect any inci- dent that arises from a test design, the test environment or anything else which is under formal configuration management.) We talk about incidents to indicate the possibility that a questionable behavior is not necessarily a true defect. We log these incidents so that we have a record of what we observed and can follow up the incident and track what is done to correct it.
- While it is most common to find incident logging or defect reporting processes and tools in use during formal, independent test phases, you can also log, report, track, and manage incidents found during development and reviews. In fact, this is a good idea, because it gives useful information on the extent to which early - and cheaper - defect detection and removal activities are happening.
- Of course, we also need some way of reporting, tracking, and managing inci- dents that occur in the field or after deployment of the system. While many of these incidents will be user error or some other behavior not related to a defect, some percentage of defects do escape from quality assurance and testing activ- ities. The defect detection percentage, which compares field defects with test defects, is an important metric of the effectiveness of the test process.
- Here is an example of a DDP formula that would apply for calculating DDP for the last level of testing prior to release to the field:
defects (testers)
- DDP= ---------------------------------------------------------- defects (testers) + defects (field)
- It is most common to find defects reported against the code or the system itself. However, we have also seen cases where defects are reported against requirements and design specifications, user and operator guides and tests.
- Often, it aids the effectiveness and efficiency of reporting, tracking and manag- ing defects when the defect-tracking tool provides an ability to vary some of the information captured depending on what the defect was reported against.
- In some projects, a very large number of defects are found. Even on smaller projects where 100 or fewer defects are found, you can easily lose track of them unless you have a process for reporting, classifying, assigning and managing the defects from discovery to final resolution.
- An incident report contains a description of the misbehavior that was observed and classification of that misbehavior. As with any written communi- cation, it helps to have clear goals in mind when writing. One common goal for such reports is to provide programmers, managers and others with detailed information about the behavior observed and the defect. Another is to support the analysis of trends in aggregate defect data, either for understanding more about a particular set of problems or tests or for understanding and reporting the overall level of system quality. Finally, defect reports, when analyzed over a project and even across projects, give information that can lead to development and test process improvements.
- When writing an incident, it helps to have the readers in mind, too. The pro- grammers need the information in the report to find and fix the defects. Before that happens, though, managers should review and prioritize the defects so that scarce testing and developer resources are spent fixing and confirmation testing the most important defects. Since some defects may be deferred - perhaps to be fixed later or perhaps, ultimately, not to be fixed at all - we should include

<!-- p.158 --> work-arounds and other helpful information for help desk or technical support teams. Finally, testers often need to know what their colleagues are finding so that they can watch for similar behavior elsewhere and avoid trying to run tests that will be blocked.
- A good incident report is a technical document. In addition to being clear for its goals and audience, any good report grows out of a careful approach to researching and writing the report. We have some rules of thumb that can help you write a better incident report.
- First, use a careful, attentive approach to running your tests. You never know when you're going to find a problem. If you're pounding on the keyboard while gossiping with office mates or daydreaming about a movie you just saw, you might not notice strange behaviors. Even if you see the incident, how much do you really know about it? What can you write in your incident report?
- Intermittent or sporadic symptoms are a fact of life for some defects and it's always discouraging to have an incident report bounced back as 'irreproducible'. So, it's a good idea to try to reproduce symptoms when you see them and we have found three times to be a good rule of thumb. If a defect has intermittent symptoms, we would still report it, but we would be sure to include as much information as possible, especially how many times we tried to reproduce it and how many times it did in fact occur.
- You should also try to isolate the defect by making carefully chosen changes to the steps used to reproduce it. In isolating the defect, you help guide the programmer to the problematic part of the system. You also increase your own knowledge of how the system works - and how it fails.
- Some test cases focus on boundary conditions, which may make it appear that a defect is not likely to happen frequently in practice. We have found that it's a good idea to look for more generalized conditions that cause the failure to occur, rather than simply relying on the test case. This helps prevent the infamous incident report rejoinder, 'No real user is ever going to do that.' It also cuts down on the number of duplicate reports that get filed.
- As there is often a lot of testing going on with the system during a test period, there are lots of other test results available. Comparing an observed problem against other test results and known defects found is a good way to find and document additional information that the programmer is likely to find very useful. For example, you might check for similar symptoms observed with other defects, the same symptom observed with defects that were fixed in previous versions or similar (or different) results seen in tests that cover similar parts of the system.
- Many readers of incident reports, managers especially, will need to understand the priority and severity of the defect. So, the impact of the problem on the users, customers and other stakeholders is important. Most defect-tracking systems have a title or summary field and that field should mention the impact, too.
- Choice of words definitely matters in incident reports. You should be clear and unambiguous. You should also be neutral, fact-focused and impartial, keeping in mind the testing-related interpersonal issues discussed in
Chapter 1 and earlier in this chapter. Finally, keeping the report concise helps keep people's attention and avoids the problem of losing them in the details.

<!-- p.158 -->

<!-- p.159 -->
- As a last rule of thumb for incident reports, we recommend that you use a review process for all reports filed. It works if you have the lead tester review reports and we have also allowed testers - at least experienced ones - to review other testers' reports. Reviews are proven quality assurance techniques and incident reports are important project deliverables.

#### 5.6.2 What goes in an incident report?
- An incident report describes some situation, behavior or event that occurred during testing that requires further investigation. In many cases, an incident report consists of one or two screens - full of information gathered by a defect- tracking tool and stored in a database.
- As mentioned above, you often document narrative information such as the summary, the steps to reproduce, the isolation steps tried and the impact of the problem. These fields should mention the inputs given and outputs observed, the discrepancy or variance from expectations, the different ways you could - and couldn't - make the problem recur and the impact. Classification informa- tion that a tester would provide includes the date and time of the failure, what phase of the project the failure was found in, the test case that produced the incident, references to specifications or other documents that provide informa- tion about correct behavior, the name of the tester (and perhaps the reviewer), the test environment and any additional information about the configuration of the software, system or environment. Sometimes testers classify the scope, severity and priority of the defect, though sometimes managers or a bug triage committee handle that role.
- As the incident is managed to resolution, managers might assign a level of priority to the report. The change control board or bug triage committee might document the risks, costs, opportunities and benefits associated with fixing or not fixing the defect. The programmer, when fixing the defect, can capture the root cause, the phase of introduction and the phase of removal.
- After the defect has been resolved, managers, programmers or others may want to capture conclusions and recommendations. Throughout the life cycle of the incident report, from discovery to resolution, the defect-tracking system should allow each person who works on the incident report to enter status and history information.
- I E E E 829 STANDARD:
- TEST INCIDENT REPORT TEMPLATE
- Test incident report identifier
- Summary
- Incident description (inputs, expected results, actual results, anomalies, date and time, procedure step, environment, attempts to repeat, testers and observers)
- Impact

<!-- p.160 -->

#### 5.6.3 What happens to incident reports after you file them?
As we mentioned earlier, incident reports are managed through a life cycle from discovery to resolution. The incident report life cycle is often shown as a state transition diagram (see Figure 5.3). While your defect-tracking system may use a different life cycle, let's take this one as an example to illustrate how an incident report life cycle might work.
In the incident report life cycle shown in Figure 5.3, all incident reports move through a series of clearly identified states after being reported. Some of these state transitions occur when a member of the project team completes some assigned task related to closing an incident report. Some of these state transitions occur when the project team decides not to repair a defect during this project, leading to the deferral of the incident report. Some of these state transitions occur when an incident report is poorly written or describes behavior which is actually correct, leading to the rejection of that report.
- Let's focus on the path taken by incident reports which are ultimately fixed.
After an incident is reported, a peer tester or test manager reviews the report.
If successful in the review, the incident report becomes opened, so now the project team must decide whether or not to repair the defect. If the defect is to be repaired, a programmer is assigned to repair it.
- Once the programmer believes the repairs are complete, the incident report returns to the tester for confirmation testing. If the confirmation test fails, the incident report is re-opened and then re-assigned. Once the tester confirms a good repair, the incident report is closed. No further work remains to be done.
- In any state other than rejected, deferred or closed, further work is required on the incident prior to the end of this project. In such a state, the incident report has a clearly identified owner. The owner is responsible for transitioning the incident into an allowed subsequent state. The arrows in the diagram show these allowed transitions.

<!-- p.161 -->
- In a rejected, deferred or closed state, the incident report will not be assigned to an owner. However, certain real-world events can cause an incident report to change state even if no active work is occurring on the incident report.
- Examples include the recurrence of a failure associated with a closed incident report and the discovery of a more serious failure associated with a deferred incident report.
- Ideally, only the owner can transition the incident report from the current state to the next state and ideally the owner can only transition the incident report to an allowed next state. Most defect-tracking systems support and enforce the life cycle and life cycle rules. Good defect-tracking systems allow you to customize the set of states, the owners, and the transitions allowed to match your actual workflows. And, while a good defect-tracking system is helpful, the actual defect workflow should be monitored and supported by project and company management.

<!-- p.162 -->

#### CHAPTER REVIEW

#### Let's review what you have learned in this chapter.

#### From Section 5.1, you should now be able to explain the basic

#### ideas of test organization. You should know why independent

#### testing is important, but also be able to analyze the potential

#### benefits and problems associated with independent test teams. You

#### should recognize the types of people and skills needed in a test

#### team and recall the tasks that a tester and a test leader will carry out.

#### You should know the glossary terms tester, test leader and test

#### manager.

#### From Section 5.2, you should now understand the fundamentals

#### of test planning and estimation. You should know the reasons for

#### writing test plans and be able to explain how test plans relate to

#### projects, test levels or phases, test targets and test execution. You

#### should know which parts of the test process require special

#### attention in test planning. You should be able to explain the

#### justification behind various entry and exit criteria that might relate

#### to projects, test levels or phases and test targets. You should be able

#### to distinguish the purpose and content of test plans from that of test

#### design specifications, test cases and test procedures, and know the

#### IEEE 829 outline for a test plan. You should know the factors that

#### affect the effort involved in testing, including especially test

#### strategies (approaches) and how they affect testing. You should be

#### able to explain how metrics, expertise and negotiation are used for

#### estimating. You should know the glossary terms entry criteria, exit

#### criteria, exploratory testing, test approach, test level, test plan, test

#### procedure and test strategy.

#### From Section 5.3, you should be able to explain the essentials of

#### test progress monitoring and control. You should know the common

#### metrics that are captured, logged and used for monitoring, as well

#### as ways to present these metrics. You should be able to analyze,

#### interpret and explain test metrics that can be useful for reporting test

#### status and for making decisions about how to control test progress.

#### You should be able to explain a typical test status report and know

#### the IEEE 829 test summary report and test log. You should know

#### the glossary terms defect density, failure rate, test control, test

#### coverage, test monitoring and test report.

#### From Section 5.4, you should now understand the basics of

#### configuration management that relate to testing. You should be

#### able to summarize how good configuration management helps us

#### do our testing work better. You should know the glossary terms

#### configuration management and version control.

#### From Section 5.5, you should now be able to explain how risk

#### and testing relate. You should know that a risk is a potential

#### undesirable or negative outcome and that most of the risks we are

#### interested in relate to the achievement of project objectives. You

#### should know about likelihood and impact as factors that determine

#### the importance of a risk. You should be able to compare and

#### contrast risks to the product (and its quality) and risks to the project

#### itself and know typical risks to the product and project. You should

#### be able to describe how to use risk analysis and risk management for

#### testing and test planning. You should know the glossary terms

#### product risk, project risk, risk and risk-based testing.

#### From Section 5.6, you should now understand incident logging

#### and be able to use incident management on your projects. You

#### should know the content of an incident report according to the

#### IEEE 829 standard. You should be able to write a high-quality

#### report based on test results and manage that report through its life

#### cycle. You should know the glossary term incident logging.

<!-- p.163 -->

#### SAMPLE EXAM QUESTIONS
Question 1 Why is independent testing
- c. The test plan is the least thorough, the test important?
- procedure specification is the most thorough and the test design specification is midway between a. Independent testing is usually cheaper than
- the two.
testing your own work.
- d. The test plan is finished in the first third of the b. Independent testing is more effective at finding
- project, the test design specification is finished in defects.
- the middle third of the project and the test c. Independent testers should determine the
- procedure specification is finished in the last processes and methodologies used.
- third of the project.
d. Independent testers are dispassionate about whether the project succeeds or fails.
- Question 5 Which of the following factors is an influence on the test effort involved in most
Question 2 Which of the following is among the
- projects?
typical tasks of a test leader?
- a. Geographical separation of tester and a. Develop system requirements, design
- programmers.
specifications and usage models.
- b. The departure of the test manager during the b. Handle all test automation duties.
- project.
c. Keep tests and test coverage hidden from
- c. The quality of the information used to develop programmers.
- the tests.
d. Gather and report test progress metrics.
- d. Unexpected long-term illness by a member of the project team.
Question 3 According to the ISTQB Glossary, what do we mean when we call someone a test
- Question 6 The ISTQB Foundation Syllabus manager?
- establishes a fundamental test process where test a. A test manager manages a collection of test
- planning occurs early in the project, while test leaders.
- execution occurs at the end. Which of the following elements of the test plan, while specified during test b. A test manager is the leader of a test team or
- planning, is assessed during test execution?
teams.
- a. Test tasks c. A test manager gets paid more than a test leader.
- b. Environmental needs d. A test manager reports to a test leader.
- c. Exit criteria d. Test team training
Question 4 What is the primary difference between the test plan, the test design specification, and the test procedure specification?
- Question 7 Consider the following exit criteria which might be found in a test plan:
a. The test plan describes one or more levels of testing, the test design specification identifies the
- I No known customer-critical defects.
associated high-level test cases and a test
- II All interfaces between components tested.
procedure specification describes the actions for
- III 100% code coverage of all units.
executing a test.
- IVAll specified requirements satisfied.
b. The test plan is for managers, the test design
- V System functionality matches legacy system for specification is for programmers and the test
- all business rules.
procedure specification is for testers who are automating tests.

<!-- p.164 -->
Which of the following statements is true about
- d. The programmers should focus their attention on fixing the remaining known defects prior to release.
whether these exit criteria belong in an acceptance test plan?
a. All statements belong in an acceptance test plan.
- Question 11 In a test summary report, the project's test leader makes the following statement, b. Only statement I belongs in an acceptance test
- 'The payment processing subsystem fails to accept plan.
payments from American Express cardholders, c. Only statements I, II, and V belong in an
- which is considered a must-work feature for this acceptance test plan.
release.' This statement is likely to be found in d. Only statements I, IV, and V belong in an
- which of the following sections? acceptance test plan.
a. Evaluation b. Summary of activities
Question 8 According to the ISTQB Glossary,
- c. Variances what is a test level?
- d. Incident description a. A group of test activities that are organized
- together.
- Question 12 During an early period of test b. One or more test design specification
- execution, a defect is located, resolved and documents.
confirmed as resolved by re-testing, but is seen c. A test type.
- again later during subsequent test execution. Which d. An ISTQB certification.
- of the following is a testing-related aspect of configuration management that is most likely to have broken down?
Question 9 Which of the following metrics would be most useful to monitor during test execution?
- a. Traceability a. Percentage of test cases written.
- b. Confirmation testing b. Number of test environments remaining to be
- c. Configuration control configured.
d. Test documentation management c. Number of defects found and fixed.
d. Percentage of requirements for which a test has
- Question 13 You are working as a tester on a been written.
project to develop a point-of-sales system for grocery stores and other similar retail outlets.
- Which of the following is a product risk for such a
Question 10 During test execution, the test
- project?
manager describes the following situation to the project team: '90% of the test cases have been run.
- a. The arrival of a more-reliable competing product
20% of the test cases have identified defects. 127
- on the market.
defects have been found. 112 defects have been
- b. Delivery of an incomplete test release to the first fixed and have passed confirmation testing. Of the
- cycle of system test.
remaining 15 defects, project management has
- c. An excessively high number of defect fixes fail decided that they do not need to be fixed prior to
- during re-testing.
release.' Which of the following is the most
- d. Failure to accept allowed credit cards.
reasonable interpretation of this test status report?
a. The remaining 15 defects should be confirmation
- tested prior to release.
- Question 14 A product risk analysis meeting is held during the project planning period. Which of b. The remaining 10% of test cases should be run
- the following determines the level of risk? prior to release.
a. Difficulty of fixing related problems in code c. The system is now ready for release with no
- b. The harm that might result to the user further testing or development effort.

<!-- p.165 --> c. The price for which the software is sold
- giving the message, "Unexpected data type: 15.
- Click to continue." ' This statement is likely to be d. The technical staff in the meeting
- found in which of the following sections of an IEEE
- 829 standard incident report?
Question 15 You are writing a test plan using the
- a. Summary
IEEE 829 template and are currently completing
- b. Impact the Risks and Contingencies section. Which of the following is most likely to be listed as a project risk?
- c. Item pass/fail criteria a. Unexpected illness of a key team member
- d. Incident description b. Excessively slow transaction-processing time c. Data corruption under network congestion
- Question 19 According to the ISTQB Glossary, what do we call a document that describes any d. Failure to handle a key use case
- event that occurred during testing which requires further investigation?
Question 16 You and the project stakeholders
- a. A bug report develop a list of product risks and project risks
- b. A defect report during the planning stage of a project. What else should you do with those lists of risks during test
- c. An incident report planning?
- d. A test summary report a. Determine the extent of testing required for the product risks and the mitigation and contingency
- Question 20 A product risk analysis is performed actions required for the project risks.
- during the planning stage of the test process.
b. Obtain the resources needed to completely cover
- During the execution stage of the test process, the each product risk with tests and transfer
- test manager directs the testers to classify each responsibility for the project risks to the project
- defect report by the known product risk it relates to manager.
- (or to 'other'). Once a week, the test manager runs c. Execute sufficient tests for the product risks,
- a report that shows the percentage of defects based on the likelihood and impact of each
- related to each known product risk and to unknown risks. What is one possible use of such a report?
product risk and execute mitigation actions for all project risks.
- a. To identify new risks to system quality.
d. No further risk management action is required
- b. To locate defect clusters in product subsystems.
at the test planning stage.
- c. To check risk coverage by tests. d. To measure exploratory testing.
Question 17 According to the ISTQB Glossary, a product risk is related to which of the following?
a. Control of the test project b. The test object c. A single test item d. A potential negative outcome
Question 18 In an incident report, the tester makes the following statement, At this point, I expect to receive an error message explaining the rejection of this invalid input and asking me to enter a valid input. Instead the system accepts the input, displays an hourglass for between one and five seconds and finally terminates abnormally,

<!-- p.165 -->

<!-- p.166 -->

#### EXERCISE: INCIDENT REPORT
Refer back to the e-mail used as an exercise in Chapter 1. Use the incident template to transform that email into a well-written defect report. Make sure you take into account and resolve some of the problems with the e-mail. Feel free to use your imagination to create additional details you might need for a good defect report.

<!-- p.167 -->

#### EXERCISE SOLUTION
This is a possible defect report derived from the e-mail. Notice that we have avoided repetition and emotive language. We have made sure to include sufficient evidence and the steps to reproduce the problem.
- Related reports
Fault report number
- Project number
- Test stage
- A1204/23b
TP1034/1
- ANB10
- System Test
- TP1034/2
Brief description The client environments are not clearly identified on screen to the user and the method of logging onto a client environment allows the test and production environments to be confused. This means that if you mis-click on a .bat file when running up the client, you may open the wrong client and not realize.
- Severity Very high
Impact assessment
- Priority Low to medium
- (not stopping testing proceeding) (could impact users' business)
Detailed description The client environments are not clearly identified on screen to the user and the method of logging onto a client environment allows the test and production environments to be confused. This means that if you mis-click on a .bat file when running up the client, you may open the wrong client and not realize.
This is a problem which if resolved would make testing done within the development and system test areas more efficient and it is also important for the user community.
This problem will arise for the users in two ways:
- They carry out UAT on their own machines and so the test data as well as the live clients are available in their lists and they may mis-select the client either when carrying out testing (and accidentally test in the live system) or may mis-select the test system when trading (think they have traded when they have not or raise help desk issues if they believe it to be a system problem).
- They carry out work in different countries/markets and need to know which they are operating in.
Steps taken by the tester:
- We have two test environments called Systest14 and Systesti 5 and my tests were set up in Systest 15.
- To run up the clients, we have to run a .bat file for either a 14 or 15 client.
- I had started two clients, that is two exchange participants, so I could do some trading between them.
- It appears I started the first client in environment 15 but when I started the second I accidentally moved the mouse a fraction so it ran the 14 .bat file that is next to it in the Explorer file list.
The client screens do not show the environment to which you are attached and so I tried to proceed with the tests I had planned and could not get the results I expected. After some investigations I realized that I had made a mistake in the test set-up by selecting the wrong client. What caused my mistake and could it be prevented? Whereas on the server side log-on to a test environment, the environment name must be typed in and it is shown on all the panels, the log-on for the client side is done by selecting a .bat file from a list of many similarly named files. There is neither a display nor the ability to determine the client environment in which one is working.
A related problem (TP1034/2) has been raised with regard to the default country/market, which is not shown on screen and may be mis-selected. Providing a log-on screen for the client and showing the selected client on screen would prevent both these user errors.
Although this is not a functionality problem and is caused by a user mistake, it is an easy mistake to make and could have a high impact. In real-life terms it means a real user could be connected to the production system and think he or she is connected to a test system and thus make improper or illegal trades. This has happened once on the production equities trading system, when a trader entered a load of test transactions into the production system by mistake and caused considerable problems (see live incident report A1204/23b). We need therefore to prevent it happening on this system.

<!-- p.168 -->
Impact on testing It took 15 person-hours to investigate and understand the root cause.
Evidence attached
- Screen shots of server and client environments 14 and 15
- Screen shots of equivalent live environments
- Screen shots of the country choice problem
- Recovery time stats for this problem, the country/market default problem and the equity system problem referred to.
