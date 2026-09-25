# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 12: System Test Planning and Automation

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 387–439 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.387 -->

#### System Test Planning

#### and Automation
- When planning for a year, plant corn. When planning for a decade, plant trees.
- When planning for life, train and educate people.
- — Chinese proverb

#### STRUCTURE OF A SYSTEM TEST PLAN
A good plan for performing system testing is the cornerstone of a successful software project. In the absence of a good plan it is highly unlikely that the desired level of system testing is performed within the stipulated time and without overusing resources such as manpower and money. Moreover, in the absence of a good plan, it is highly likely that a low-quality product is delivered even at a higher cost and later than the expected date.
- The purpose of system test planning, or simply test planning, is to get ready and organized for test execution. Starting a system test in an ad hoc way, after all the modules are checked in to the version control system, is ineffective. Working under deadline pressure, people, that is, test engineers, have a tendency to take shortcuts and to "just get the job done," which leads to the shipment of a highly defective product. Consequently, the customer support group of the organization has to spend a lot of time in dealing with unsatisfied customers and be forced to release several patches to demanding customers. Test planning is essential in order to complete system testing and ship quality product to the market on schedule.
Planning for system testing is part of overall planning for a software project. It provides the framework, scope, resources, schedule, and budget for the system testing part of the project.
- Test efficiency can be monitored and improved, and unnecessary delay can be avoided with a good test plan. The purpose of a system test plan is summarized as follows:
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.388 -->
- SYSTEM TEST PLANNING AND AUTOMATION
TABLE 12.1
- Outline of System Test Plan
1. Introduction
2. Feature description
3. Assumptions
4. Test approach
5. Test suite structure
6. Test environment
7. Test execution strategy
8. Test effort estimation
9. Scheduling and milestones
- It provides guidance for the executive management to support the test project, thereby allowing them to release the necessary resources to perform the test activity.
- It establishes the foundation of the system testing part of the overall soft- ware project.
- It provides assurance of test coverage by creating a requirement traceability matrix.
- It outlines an orderly schedule of events and test milestones that are tracked.
- It specifies the personnel, financial, equipment, and facility resources required to support the system testing part of a software project.
- The activity of planning for system testing combines two tasks: research and estimation. Research allows us to define the scope of the test effort and resources already available in-house. Each major functional test suite consisting of test objectives can be described in a bounded fashion using the system requirements and functional specification as references. The reader may refer to Chapter 11 for a discussion of the test suites described in a bounded fashion.
- A system test plan is outlined in Table 12.1. We explain the ways one can create a test plan. The test plan is released for review and approval after the author, that is, the leader of the system test group, completes it with all the pertinent details. The review team must include software and hardware development staff, customer support group members, system test team members, and the project manager responsible for the project. The author(s) should solicit reviews of the test plan and ask for comments prior to the meeting. The comments can then be addressed at the review meeting. The system test plan must be completed before the software project is committed.

#### INTRODUCTION AND FEATURE DESCRIPTION
The introduction section of the system test plan describes the structure and the objective of the test plan. This section includes (i) test project name, (ii) revision

<!-- p.389 -->
- 12.4 TEST APPROACH history, (iii) terminology and definitions, (iv) names of the approvers and the date of approval, (v) references, and (vi) summary of the rest of the test plan.
- The feature description section summarizes the system features that will be tested during the execution of this test plan. In other words, a high-level description of the functionalities of the system is presented in this section. The feature description for the FR/ATM service interworking example is discussed in Chapter 11.

#### ASSUMPTIONS
The assumptions section describes the areas for which test cases will not be designed in this plan due to several seasons. First, the necessary equipment to carry out scalability testing may not be available. Second, it may not be possible to procure third-party equipment in time to conduct interoperability testing.
Finally, it may not be possible to conduct compliance tests for regulatory bodies and environment tests in the laboratory. These assumptions must be considered while reviewing a system test plan.

#### TEST APPROACH
The overall test approach is an important aspect of a testing project which consists of the following:
- Lessons learned from past test projects are useful in focusing on prob- lematic areas in the testing process. Issues discovered by customers that were not caught during system testing in past projects are discussed. For example, if a customer encountered a memory leak in the system in the past project, action must be taken to flush out any memory leak early in system test execution. An appropriate response may be needed to develop effective test cases by using sophisticated software tools such as memory leak detectors from the market.
- If there are any outstanding issues that need to be tested differently, for example, requiring specific hardware and software configuration, then these issues need to be discussed here.
- A test automation strategy for writing scripts is a topic of discussion.
- Test cases should be identified in the test factory that can be reused in this test plan.
- Outline should be prepared of the tools, formats, and organizing scheme, such as a traceability matrix, that will be used and followed during the test project.
- Finally, the first level of test categories, which are likely to apply to the present situation and as discussed in Chapter 8, are identified.

<!-- p.390 -->
- SYSTEM TEST PLANNING AND AUTOMATION

#### TEST SUITE STRUCTURE
Detail test groups and subgroups are outlined in the test suite structure section based on the test categories identified in the test approach section. Test objectives are created for each test group and subgroup based on the system requirements and functional specification discussed in Chapter 11. A traceability matrix is generated to make an association between requirements and test objectives to provide the highest degree of confidence. Note that at this stage only test suites along with the test objectives are identified but not the detail test cases. Identification of test objectives provides a clue to the total number of new test cases that need to be developed for this project. If some existing test cases, automated or manual, need to be run as regression tests, those test cases must be included in the test suite.
This information is useful in estimating the time required to create the test cases and to execute the test suite, as discussed in Section 12.8. The test suite structure for the FR/ATM service interworking example is discussed in Chapter 11.

#### TEST ENVIRONMENT
It is necessary to plan for and design the test environment, also called a test bed or a test laboratory, to make the execution of system-level test cases effective. It is a challenge to design test environments which contain only a small proportion of the equipment and facilities used in actual operation because of budget limitations. The central idea in using a small proportion of equipment and facilities is to do more with less. The objective here is to achieve effective testing whereby most of the defects in the system are revealed by utilizing a limited quantity of resources. One has to be innovative in designing a test bed such that the test objectives are fulfilled by executing the test cases on the test bed. One must consider alternatives, or, at least, a scaled-down version of the deployment environment from the standpoint of cost-effectiveness. Efforts must be made to create a deployment environment by using simulators, emulators, and third-party traffic generation tools. Such tools are found to be useful in conducting scalability, performance, load, and stress testing. An emulator may not be an ideal substitute for real equipment, but as long as it satisfies the purpose, it is worth investing in. We explained in Chapter 8 that there are different categories of test cases designed at the system level.
Therefore, multiple test environments are constructed in practice for the following reasons:
- To run scalability tests, we need more resources than needed to run func- tional tests.
- Multiple test beds are required to reduce the length of system testing time.
- Preparing for a test environment is a great challenge in test planning. This is especially true in testing distributed systems and computer networks where a variety of equipment are connected through communication protocols. For example, such equipment includes user computers, servers, routers, base stations in a wireless

<!-- p.391 -->
- 12.6 TEST ENVIRONMENT network, authentication servers, and billing servers. It may take several months to set up an effective test bed for large, complex systems. It requires careful planning, procurement of test equipment, and installation of the equipment in a test facility different from the software development facilities so that system testing is performed effectively. Developers have their own test environments to perform unit tests and integration tests. However, a separate, dedicated system test laboratory, different from the ones used in unit and integration testing, is essential for the following reasons:
- Test engineers need to have the ability to reconfigure a test environment.
- Test activities need not interfere with development activities or live oper- ations.
- Increased productivity is achieved by having a dedicated test laboratory.
A central issue concerning setting up of a system test laboratory is the justification to procure the equipment. Note that there is a need to justify each item to be procured. A good justification for procuring the equipment can be made by answering the following questions:
- Why do we need this equipment?
- What will be the impact of not having this equipment?
- Is there an alternative to procuring this equipment?
The technical leader of the system test engineering group should gather some facts and perform some preparation activities in order to get answers to these questions.
The following items are part of a good fact gathering process:
- Reviews the system requirements and the functional specification
- Participates in the review processes to better understand the system and raise potential concerns related to the migration of the system from the development environment to the deployment environment
- Documents his or her findings
The following preparation activities are conducted to support the development of a system test bed:
- Obtain information about the customer deployment architecture, includ- ing hardware, software, and their manufacturers. For example, the real deployment network diagram along with the software configuration is use- ful in designing a scaled-down version of the system in the laboratory. The manufacturer names will be handy in procuring the exact equipment for interoperability and compatibility testing.
- Obtain a list of third-party products to be integrated with the SUT. Iden- tification of the external products is important because of the need for performing interoperability testing.
- List third-party test tools to be used to monitor, simulate, and/or generate real traffic. This traffic will be used as input to the SUT.

<!-- p.392 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- Identify the third-party software tools to be used under licenses.
- Identify the hardware equipment necessary to support special features specified in the requirement/test objectives, such as high availability and backup/recovery exercises within the test environment.
- List the number of hardware copies to carry out system testing if the project involves new hardware.
- Analyze the functional, performance, stress, load, and scalability test objec- tives to identify elements of the test environment that will be required to support those tests.
- Identify the security requirements for the test environment. Ensure that the security test cases can be executed using the test environment and an intruder cannot disrupt the stress and stability tests that may be running overnight or over the weekends.
- List the small, but necessary networking gears that may be required to set up the test laboratory, such as switches, terminal servers, hubs, attenuators, splitters, personal computers, servers, and different kinds and sizes of cables to interconnect these gears.
- List any other accessories required to facilitate system testing, such as racks, vehicles, and special shielding to prevent radiation.
After the above fact gathering and researching activities, the team leader develops a schematic diagram of one or more test beds in terms of the following two items:
- High-level graphic layout of test architectures
- Table of types of equipment, their quantities, and their descriptions to support the test architecture
- The equipment list should be reviewed to determine the equipment available in-house and those that need to be procured. The list of equipment to be procured constitutes a test equipment purchase list. The list needs to include quantities required, unit price information, including maintenance cost, and justification, as outlined in the template shown in Table 12.2. The team leader must specify, for each item in the justification column, the justification for the item and the impact it will have on system testing in terms of quality and a time-to-market schedule. The team leader may obtain a quote from the suppliers to get an accurate unit price. The test team leader needs to keep track of the equipment received and their installation after the budget is
TABLE 12.2
- Equipment Needed to be Procured
Equipment to Procure
- Quantity
- Unit Price
- Maintenance Cost
- Justification

<!-- p.393 -->
- 12.7 TEST EXECUTION STRATEGY approved and the orders are placed. The leader needs to ensure that these activities are on track to meet the overall software project schedule.

#### TEST EXECUTION STRATEGY
It is important to have a proper game plan ready before the system test group receives a software system for the first time for performing system testing.
- The game plan is in the form of a system test execution strategy to carry out the task [1]. We address the following concerns by putting a game plan in place before initiating system testing:
- How many times are the test cases executed and when?
- What does one do with the failed test cases?
- What happens when too many test cases fail?
- In what order are the test cases executed?
- Which test cases are to be run just before ending the system testing phase?
- In the absence of a good system test execution strategy, it is highly unlikely that the desired system-level test is performed within the given time and without overusing resources.
- Let us consider a simple execution strategy. Assume that a system test team has designed a test suite T for a system S. Due to the detection and removal of defects and the possibility of causing more defects, S is an evolving system that can be characterized by a sequence of builds B0, B1, B2, . . . , Bk, where each build is expected to have fewer defects than its immediate predecessor. A simple strategy to perform system testing is as follows: Run the test set T on B0 to detect a set of defects D0; let B1 be a build obtained from B0 by fixing defects D0; run T on B1 to detect a set of defects D1; let B2 be a build obtained from B1 by fixing defects D1; and this process can continue until the quality level of the system is at least the desired quality level. One can adopt such a simple execution strategy if all the test cases in T can be independently executed, that is, no test case is blocked due to a defect in the system. If all the reported defects are immediately fixed and no new defects are introduced, then system testing can be considered to be over by running T just twice: once on B0 to detect D0 and a second time on
B1 for confirmation. In the above discussion, we refer to running T , or a subset thereof, on a new build of a software SUT as a system test cycle.
- However, the processes of test execution, defect detection, and fixing defects are intricately intertwined. The key characteristics of those processes are as follows:
- Some test cases cannot be executed unless certain defects are detected and fixed.
- A programmer may introduce new defects while fixing one defect, which may not be successful.
- The development team releases a new build for system testing by working on a subset of the reported defects, rather than all the defects.

<!-- p.394 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- It is a waste of resources to run the entire test set T on a build if too many test cases fail.
- As the number of reported defects significantly reduces over a few iterations of testing, it is not necessary to run the entire test set T for regression testing—a carefully chosen subset of T is expected to be adequate.
- Therefore, the simple test execution strategy explained above is not practical. An effective and efficient execution strategy must take into account those characteristics of test execution, defect detection, and defect removal.
- We present a process model for a metric-based, multicycle test execution strategy which clearly defines an entry criterion to start system testing, how to prioritize execution of test cases, when to move from one test cycle to the next, when to rerun failed test cases, when to suspend a test cycle and initiate root cause analysis, and how to choose a subset of test cases in the final test cycle for regression testing. We characterize each test cycle by a set of six parameters:
goals, assumptions, test execution, revert and extension criteria, action, and exit criteria. The idea behind a parameterized test cycle is twofold: (i) the quality level of a system is raised in a measurable, controlled, and incremental manner possibly from the initial low level to the final high level and (ii) the process of system testing is broken down into a sequence of repeatable steps. The parameter values in each test cycle allow the system test leader to effectively control the progress of system testing so that the system moves one step closer to the desired, final quality level.

#### Multicycle System Test Strategy
The idea of a multicycle test execution strategy with three cycles, for example, is illustrated in Figure 12.1a. Figure 12.1b shows how the quality of a product increases from test cycle to test cycle. In one test cycle, all the test cases in the entire test suite T , or a carefully chosen subset of T , are executed at least once. It is expected that a number of defects are fixed within the life-span of a test cycle so that the quality level of the system is raised by a certain amount, as illustrated in
Figure 12.1b. The need for two root cause analyses, one by the development team and one by the system test team, is explained later in this section. The total number of test cycles to be used in individual test projects is a matter of a management decision based on the level of the delivered quality one wants to achieve, the extent to which a test suite covers the requirements of the system, and the effectiveness of defect fixes.

#### Characterization of Test Cycles
Each test cycle is characterized by a set of six parameters: goals, assumptions, test execution, actions, revert and extension criteria, and exit criteria. Appropriate values must be assigned to these parameters while preparing a concrete test execution strategy. In Section 12.7.6, we give real-life, representative instances of these parameters for three test cycles, where the third test cycle is the final one.

<!-- p.395 -->
- 12.7 TEST EXECUTION STRATEGY
- Root cause analysis by the development team
- Revert
- Begin
- Test
- Test
- Test cycle 1 cycle 2 cycle 3
- End
- Root cause analysis by the system test team
- (a) Progress of system testing in terms of test cycles
- Quality at the
- Quality at
- Cycle 1
- Cycle 2
- Cycle 3 beginning the end
- (b) Desired increase in quality level
Figure 12.1
- Concept of cycle-based test execution strategy.
- A system test team sets its own goals to be achieved in each test
- Goals cycle. These goals are ideal in the sense that these are very high standard goals, and consequently, may not be achievable in a given test cycle. The motivation for setting ideal goals is that it is not known what weaker goal is desirable and achievable. Setting a weaker goal has the danger of discouraging the development and test teams from achieving stronger goals. Therefore, we aim to achieve ideal goals in each test cycle, but we are ready to exit from a test cycle even if the goals are not fully achieved. An exit criterion specifies the termination of a test cycle.
Goals are specified in terms of the number of test cases to pass within a test cycle.
Though goals can also be specified in terms of the number of defects remaining in the software product at the end of each system test cycle [2], predicting the remaining number of defects is a very difficult task [3].
Remark 1.
- The goal of a test cycle may be changed due to unforeseen circumstances. For example, a testing cycle is terminated prematurely because of the poor quality of the software. However, the system test group may proceed to complete the system testing cycle to gain hands-on experience and to be able to identify needs for additional test cases. In this situation, the specified goal of the test cycle can be changed to understanding and improving the effectiveness of the test cases.

<!-- p.396 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- A SIT group and a system test group work in an autonomous
- Assumptions but cooperative manner in an organization. The SIT group produces builds almost regularly, whereas the system test group selects builds for testing on its own schedule, say, once every two weeks. As a consequence, not all builds are accepted for system testing. In the assumption part, the system test group records its own assumption about when to select builds for system testing. Appropriate assumptions must be made in order to achieve the goals. For example, consider a goal that
90% of test cases should pass in a five-week test cycle and another assumption that the system test team will accept just one new build from the SIT group during the test cycle. Assume that at the end of the fourth week of testing the total number of passed, failed, and blocked test cases are at 70, 7, and 23%, respectively.
A test case is said to be blocked if a defect prevents the execution of the test case. Therefore, the goal cannot be achieved by the end of the fifth week. The team can accept builds from the SIT group on a daily basis to avoid this situation. One has to spend a significant amount of time in setting up the test beds by installing a build every day to pick a daily build for system testing. Therefore, a test manager must make an appropriate assumption to allow them to achieve the desired goal.
- Test cases are simultaneously executed in multiple test envi-
- Test Execution ronments by using the concept of test prioritization. Prioritization of test execution changes between test cycles. This offers a trade-off between prioritizing test cases just once for the entire duration of system testing and prioritizing test cases from build to build. Some basic ideas in test prioritization are as follows: (i) test cases that exercise basic functionalities have higher priority than the rest in the first test cycle; (ii) test cases that have failed in one test cycle have a higher priority in the following test cycle; and (iii) test cases in certain test groups have higher priority than the others. There are three differences between test prioritization studied in the past [4–6] and a new approach presented in this book, which are as follows:
- 1. Test prioritization has been considered largely for regression testing. In our test strategy, test cases are prioritized for development testing as well.
- Test cases are prioritized during system testing in order to exercise the likely vulnerable part of the code early so that developers will have more time to debug and fix the defects, if there are any. For example, if the defects are revealed toward the end of a test cycle, the developers may not have enough time to fix the defects; moreover, the system test team may not be able to validate the fixes in a very short time. Srivastava and Thiagarajan [7] present a test prioritization technique for regression testing during development. Their test prioritization algorithm is based on block-level differences between the compiled binary code of the previous version of a system and its current version to be tested. The prioritization algorithm tries to pick a test from the remaining tests that will cover the maximum number of the remaining impacted, that is, new or modified, blocks.

<!-- p.397 -->
- 12.7 TEST EXECUTION STRATEGY
- 2. Test prioritization produces a single sequence of ordered test cases, while the need and opportunity for producing smaller, concurrent test execu- tion sequences have been ignored. In our approach, simultaneity of test executions and importance of test cases have been factored into test pri- oritization. Multiple, concurrent test environments allow us to shorten the length of system testing. Kapfhammer [8] proposes the idea of running regression tests on multiple communicating machines.
- 3. It is highly unlikely that tens of engineers working on a test project have identical interest and expertise in all aspects of a system. For example, one person might be an expert in performance evaluation, whereas another person may be useful in user-interface testing. Test cases falling in their respective categories are separately prioritized.
- Each test cycle must be completed within
- Revert and Extension Criteria a stipulated time. However, the duration of a test cycle may be extended under certain circumstances, and in the worst case, the test cycle must be restarted from the beginning. The conditions for prematurely terminating a test cycle and for extending a test cycle must be precisely stated. Essentially, the concept of a revert criterion is used to ensure that system testing contributes to the overall quality of the product at reduced cost. It may not be useful to continue a test cycle if it is found that the software is of too poor quality. On the other hand, a test cycle can be extended due to various reasons, such as (i) a need to reexecute all the test cases in a particular test group because a large fraction of the test cases within the group failed or (ii) a significantly large number of new test cases were added while test execution was in progress. The idea of a revert criterion discussed above is similar to the idea of stopping rules for testing [9].
- Two unexpected events may occur while a test cycle is in progress:
- Actions (i) too many test cases fail and (ii) the system test team has to design a large number of new test cases during the test cycle. On the one hand, the development team tries to understand what went wrong during development when too many test cases fail. On the other hand, when too many new test cases have to be designed, the system test team tries to understand what went wrong in the test planning phase.
The two kinds of events require different kinds of responses from the development team and the system test team, as explained below.
- It is useful to alert the development team once the number of failed test cases reaches a predefined level. Consequently, the developers take an action in the form of root cause analysis (RCA). In this analysis, the developers study the software components to identify whether a defect was in new, old, rewritten, or refixed code, which is discussed in Chapter 13. Next, the following question is asked: Would it have been possible to detect the defect during an earlier phase in the development cycle, such as design review, code review, unit testing, or integration testing? If the answer is yes, then corrective actions are taken by updating the design specification, reviewing the code, and adding new test cases for unit testing and integration testing to improve the quality of these error-prone software

<!-- p.398 -->
- SYSTEM TEST PLANNING AND AUTOMATION components. The detailed defect analysis is discussed in the system test execution
Chapter 13.
- Test engineers may find the need to design new test cases as test executions reveal defects and those defects are fixed. The total number of test cases keep increasing as testing continues. A significant increase in the number of test cases implies that the initial planning for test design was not very accurate, and this may adversely affect the test execution schedule. In addition, management may want to know the reason for the initial number of test cases being low. The system test team initiates an RCA when the total number of newly designed test cases crosses a certain threshold. The test team studies all the new test cases and categorizes them into different groups based on the functional requirements. Next, the functional specification and/or any other relevant documents are studied to understand why the test team was unable to identify the objectives of these new test cases in the first place.
- We know when a test cycle has completed by applying an exit
- Exit Criteria criterion. Mere execution of all the test cases in a test suite, or a subset thereof, does not mean that a cycle has completed. There is a need to monitor some quality metrics associated with the test cycle. Examples of these metrics are explained in detail for three test cycles. Determining the exit criteria of the final test cycle is a complex issue. It involves the nature of products (e.g., shrink-wrap application versus an operating system), business strategy related to the product, marketing opportunities and timing, and customer requirements, to name just a few [10]. The exit criteria considered here takes the view that quality is an important attribute and that time-to-market with desirable qualities is a major goal.

#### Preparing for First Test Cycle
It is desirable to understand the following concepts in order to get ready for the first test cycle: (i) the different states of a known defect in the form of a life cycle from the new state to the closed state, (ii) assignment of test cases to test engineers, and (iii) an entry criterion telling us when to start the first test cycle. These concepts are explained below.
- The idea behind giving a life-cycle model to defects
- Life Cycle of a Defect is to be able to track them from the time they are detected to the time they are closed. The life cycle of a defect is represented by a state transition diagram with five states: new, assigned, open, resolved, and closed. The states of defects are used in the description of individual test cycles. A defect is put in the new state by a test engineer, called a submitter, as soon as it is revealed by a failed test case.
After a defect in the new state is reviewed and presumed to be a true defect, it is moved to the assigned state, which means that the defect has been assigned to a software developer. The software developer moves the defect from the assigned state to the open state as soon as he or she starts working on the defect. Once the developer is satisfied by means of unit testing that the defect has been fixed, the defect is moved to the resolved state. The submitter verifies the fix by executing

<!-- p.399 -->
- 12.7 TEST EXECUTION STRATEGY the associated failed test cases against the new build prepared by the development team after a defect moves to the resolved state. If the submitter is satisfied by means of system testing that a defect in the resolved state has been truly fixed, the defect is moved to the closed state, and the associated test cases are declared as passed. Otherwise, the defect is moved back to the open state, and the associated test cases are still considered to have failed. A detailed model of a defect life-cycle is discussed in Chapter 13.
- Since no single engineer is going to execute all
- Assignment of Test Cases the test cases all by themselves, it is desirable to assign test cases to appropriate test engineers by considering their expertise and interest. Assignment of test cases to test engineers may be changed from test cycle to test cycle for three reasons:
(i) when a test case is assigned to a different engineer, the test case is likely to be executed from a different perspective; (ii) an opportunity to learn something new makes a positive impact on employee morale; and (iii) knowledge about test cases is distributed throughout the test group, so if a test engineer is temporarily unavailable for the task, it is easy to find a competent replacement.
- The entry criteria for the first test cycle,
- Entry Criteria for First Test Cycle given in Table 12.3, tell us when we should start executing system tests. The criteria consist of five groups which depend on five cross-functional groups: marketing, hardware, software, technical publication, and system testing. Each group has one or more condition items to be satisfied. System testing should not start until all the groups of the entry criteria are satisfied. Otherwise, a revert criterion may be triggered sooner during system test execution.
- The first group of the entry criteria concerns the completion of the project plan. The marketing team provides a business justification for the proposed product and its requirements. The engineering team defines a development approach, an execution environment, a schedule of the milestones, and the possible risks involved, identifying the dependencies of the product on other elements. The software project plan must be reviewed and approved by the software, hardware, marketing, and technical publication groups before system testing is initiated.
- System testing may include new hardware, and, therefore, the second group of the entry criteria is about adequate testing of any new hardware system or subsystem used by the software system. The pass-and-fail results obtained from executing test cases cannot be considered to be dependable without a stable hardware base. It is important to ensure that the hardware has gone through the following three phases:
(i) planning and specification; (ii) design, prototype implementation, and testing;
and (iii) integration with the software system.
- The third group of the entry criteria is about completion of the development and testing work by the software development group. It consists of seven criteria, which provides evidence that the system is sufficiently stable to withstand the rigor of system testing. The stability of a system should be based on metrics and evidence, rather than statements from software managers to start system testing.
For example, documentation of weekly passed-and-failed status of all the unit and integration test cases should be available for review. The unit test and system

<!-- p.400 -->
- SYSTEM TEST PLANNING AND AUTOMATION
TABLE 12.3
- Entry Criteria for First System Test Cycle
Group
- Criteria
1. Marketing
- 1. Project plan and/or system requirements document is complete and updated.
2. Hardware
- 2. All approved hardware versions for field deployment are available in-house. A list of these hardware versions should be provided.
- 3. Hardware version control process is in place and documented.
- 4. Hardware DVT plan is completed and results are available.
3. Software
- 5. All functional specifications (FSs) are complete and have been updated to be in sync with the implementation. A list of individual FSs, including version number and status, must be provided.
- 6. All design specifications (DSs) are complete and have been updated to be in sync with the implementation. A list of DSs, including version number and status, must be provided.
- 7. All code complete and frozen; code changes allowed for only defect fixing but not features.
- 8. A software version control is in place.
- 9. 100% unit tests are executed and passed.
- 10. 100% system integration tests are executed and passed.
- 11. Not more than two unique crashes have been observed during the last two weeks of integration testing.
4. Technical publication
- 12. A draft version of the user guide is available.
5. System testing
- 13. The system test plan is in place (reviewed and approved).
- 14. Test execution working document is in place and complete.
integration test reports must be thoroughly reviewed by the system test team before the start of the first test cycle.
- The fourth group of the entry criteria concerns the readiness of the user guides written by technical writers. Unless the user guides are ready, the system test engineers will not be able to verify the accuracy and usability.
- The fifth group of the entry criteria relates to a system test plan. Detailed test cases are included in the test plan. One can estimate the quality of the software early in the system testing phase [11] by documenting the test cases. The system test plan must be reviewed and approved by the software, hardware, marketing, and technical publication groups before the start of system testing.
- Cross-functional review meetings must be conducted to track the status of the readiness criteria, outlined in Table 12.3, at least four weeks prior to the start of the first test cycle. Representatives from the five groups must attend the cross-functional review meeting to provide the status in their respective areas. Any exceptions to these criteria must be documented, discussed, and agreed upon at the final cross-functional status review meeting.

<!-- p.401 -->
- 12.7 TEST EXECUTION STRATEGY

#### Selecting Test Cases for Final Test Cycle
Though it is desirable to reexecute all the test cases in the final test cycle, a lack of time and additional cost may not allow the system test team to do so. The concept of regression testing is applied only in the final test cycle. In our approach, test cases are selected based on (i) the results of their prior execution; (ii) their membership in certain test groups: basic, functionality, robustness, interoperability, stress, scalability, performance, and load and stability; and (iii) their association with software components that have been modified.
- Test cases are selected in three steps: In the first step, the test suite is partitioned into four different bins—red, yellow, green, and white—based on certain criteria which are described in the selection procedure given below. The red bin is used to hold the test cases that must be executed. The yellow bin is used to hold the test cases that are useful to execute. The green bin is used to hold the test cases that will not add any value to regression testing and thus can be skipped. The rest of the test cases are included in the white bin. In other words, the test cases for which no concrete decision can be made in the first step are put in the white bin.
In the second step, test cases from the white bin are moved to the other bins by considering the software components that were modified during system testing and the test cases that are associated with those components. Finally, in the third step, the red and yellow bins are selected for regression testing. In the following, we present the test selection procedure:

**Step 1:**
- The test suite is partitioned into red, yellow, green, and white bins as follows:
- Red: The red bin holds the following kinds of test cases that must be executed:
- Test cases that failed at least once in the previous test cycles.
- Test cases from those test groups for which RCA was conducted by the development team in the previous test cycles.
- Test cases from the stress, scalability, and load and stability test groups.
- These test cases are more likely to reveal system crash defects. They are selected to ensure that the final build is stable and the probability of the system crashing at the customer site is extremely low.
- Test cases from the performance test category. The performance char- acteristic must be measured against the final build that is going to be released to the customers.
- Yellow: The yellow bin holds the test cases that are useful to execute.
- This bin includes those test cases whose objectives are similar to the objectives of the test cases in the red bin. For example, let a test case with the following objective be in the red bin: While software up-gradation is in progress, the CPU utilization should not exceed 60%.
- Then, a test case with the following objective is put in the yellow bin:
- Verify that software image can be upgraded to the nth release from the
- (n −1)th release in less than 300 seconds. The condition, that is, less

<!-- p.402 -->
- SYSTEM TEST PLANNING AND AUTOMATION than 60% CPU utilization, tells us when to execute the upgradation test.
- Green: The green bin holds the test cases that will not add any value to regression testing and thus can be skipped. This bin includes those test cases whose objectives are implicitly covered by the execution of the test cases in the red and yellow bins. For example, if a test case with the objective "Verify that a software image can be upgraded to the nth release from the (n −1)th release in less than 300 seconds" is in the yellow bin, then a basic test case with the objective "The software can be upgraded to the nth release from the (n −1)th release" is included in the green bin.
- White: The test cases for which no concrete decision can be made in the first step are put in the white bin. This includes the rest of the test cases not falling in the red, yellow, or green bin.

**Step 2:**
- Test cases from the white bin are moved to the other bins by considering the software components that were modified during the system testing and the test cases that are associated with those components. The software developers identify all the software components that have been modified after the start of the first test cycle. Each test case from the white bin is mapped to the identified software components. This mapping is done by analyzing the objective of the test case and then checking whether the modified code of the identified software components is exercised by executing the test cases. The test cases that are mapped to more than one, one, or zero software components are moved to the red, yellow, or green bin, respectively.

**Step 3:**
- Test cases from the red and yellow bins are selected for regression testing as follows:
- All the test cases from the red bin are selected for the final test cycle.
- Depending on the schedule, time to market, and customer demand, test cases from the yellow bin are selected for the final test cycle.
Remark 2.
- It is useful to understand the selection strategy explained above. The red bin holds the test cases that must be selected in the final test cycle. The test cases falling in the "must execute" category are (i) the test cases which had failed in the previous test cycles; (ii) the test cases from the groups for which
RCA was performed in the previous test cycles; (iii) test cases from the stress, scalability, and load and stability test groups; and (iv) the test cases which concern modified software components. We remind the reader that RCA for a test group is performed if too many test cases had failed from that group. We put emphasis on a test group by selecting its test cases in the final test cycle. Test cases from the stress, scalability, and load and stability groups are also included in the final test cycle by default, even though those test cases may not concern the modified components. The rationale for their inclusion is that one must run a final check on the stress, scalability, load, and stability aspects of software systems—such as

<!-- p.403 -->
- 12.7 TEST EXECUTION STRATEGY servers, Internet routers, and base stations in wireless communication—which are likely to serve thousands of simultaneous end users.

#### Prioritization of Test Cases
Prioritization of test cases means ordering the execution of test cases according to certain test objectives. Formulating test objectives for prioritization of individual test cases is an extremely difficult task. Here, we discuss test prioritization in terms of groups of test cases with common properties. An example of a test objective for prioritization is: Execute the maximum number of test cases without being blocked.
Furthermore, a major concern from software developers is that test engineers report critical defects (e.g., defects related to system crash) toward the end of test cycles.
This does not give them enough time to fix those defects. In addition, blocking defects need to be fixed earlier in the test cycles in order to execute the blocked test cases. Therefore, we need to prioritize the execution of tests to detect critical defects early in the test cycles. In a multicycle-based test execution strategy, it is desirable to have different test objectives for prioritization in different test cycles for three reasons: (i) initially the quality level of the system under test is not very high, (ii) the quality of the system keeps improving from test cycle to test cycle, and (iii) a variety of defects are detected as testing progresses. Below we explain test prioritization in individual test cycles.

**Test Prioritization in Test Cycle 1**
Principle.
- Prioritize the test cases to allow the maximum number of test cases to completely execute without being blocked.
- Test engineers execute their assigned test cases in different test environments.
Each engineer prioritizes the execution of their subset of test cases as follows:
- A high priority is assigned to the test cases in the basic and functionality test groups.
- A medium priority is assigned to the robustness and interoperability test groups.
- A low priority is assigned to the test cases in the following groups: docu- mentation, performance, stress, scalability, and load and stability tests.
The basic tests give prima facie evidence that the system is ready for more rigorous tests. The functionality tests provide a comprehensive testing over the full range of the requirements within the capabilities of the system. Both of these test groups are given high priority in the first test cycle to ensure that any functionality defects are fixed first. Functionality defects can block the execution of other test group. Stress, performance, scalability, load, and stability tests need complex configurations across different platforms, operating systems, and database management systems. Execution of these tests depends on the outcome of the interoperability and robustness tests. Therefore, interoperability and robustness test cases are executed

<!-- p.404 -->
- SYSTEM TEST PLANNING AND AUTOMATION next to flush out any issues that may block the execution of stress, performance, scalability, load, and stability tests.

**Test Prioritization in Test Cycle 2**
Principle.
- Test cases which failed in the previous test cycle are executed early in the test cycle.
- In the second test cycle, the test cases are reassigned to the test engineers based on their interest and expertise. The process described in Section 12.7.4 is used to distribute all the test cases into three different bins: red, yellow, and green.
In this step, we are not selecting a subset of the test suite. Instead, the idea of partitioning a test suite is further used in prioritizing test cases. Each test engineer prioritizes the execution of test cases in their subset as follows:
- A high priority is assigned to the test cases in the red bin.
- A medium priority is assigned to the test cases in the yellow bin.
- A low priority is assigned to the test cases in the green bin.

**Test Prioritization in Test Cycle 3**
Principle.
- Test prioritization is similar to that in the second test cycle, but it is applied to a selected subset of the test cases chosen for regression testing.
- Once again, the test cases are reassigned based on interest and expertise among the test engineers. Then each test engineer prioritizes the execution of test cases in their assigned subset as follows:
- A high priority is assigned to the test cases in the red bin.
- A low priority is assigned to the test cases in the yellow bin.
The reader may recall from the discussion of Section 12.7.4 that the test cases in the green bin are not executed in the final test cycle.

#### Details of Three Test Cycles
As we move from test cycle to test cycle, new test cases may be included, and the revert criteria and the exit criteria are made more stringent so that the quality of a system improves, rather than deteriorates, as testing progresses. Note that we have given values of the parameters in a test cycle. The concrete values used in the test cycles are customizable according to the testing capabilities and needs of an organization. The values used in the paper are actual values used in real test projects. We have used concrete values in the description of test cycles to make the descriptions meaningful and to be able to observe improvement in quality from test cycle to test cycle.

<!-- p.405 -->
- 12.7 TEST EXECUTION STRATEGY
- In this cycle, we try to detect most of the defects by executing all

**Test Cycle 1** the test cases. The six characteristic parameters of the first test cycle are described in the following.
- We intend to execute all the test cases from the test suite and max-
- Goals imize the number of passed test cases. The goal is to ensure that 98% of the test cases have passed.
- The system test group accepts a software image once every
- Assumptions week for the first four weeks and once every two weeks afterward. The possibility of some test cases being blocked is more in the first four weeks of the test cycle because of more priority 1 ("critical") defects being reported earlier in the test cycle due to the execution of higher priority test cases. Unless these defects are resolved quickly, the test execution rate may slow down. Therefore, it is useful to accept new software images every week. We have observed that software images become more stable after four weeks, and test execution is not blocked. Subsequently, the system test team may accept software images once every two weeks.
- Test cases are executed according to the prioritization strat-
- Test Execution egy for this test cycle explained in Section 12.7.5.
- Essentially, if the number of failed test cases
- Revert and Extension Criteria reaches 20% of the total number of test cases to be executed, the system test team abandons this test cycle. The test cycle is restarted when the development team claims that the defects have been fixed. Assume that there are 1000 test cases to be executed. If the system test team observes that 200 test cases, which is
20% of 1000, out of the first, say, 700 test cases have failed, there is no point in continuing with the test cycle. This is because the quality of the product is too low, and any further testing before the defects are fixed is a waste of testing resources.
If more than two unique crashes are observed during the test cycle, the system test team runs regression tests after the crash defects are fixed. If the number of failed test cases for any group of test cases, such as functionality, performance, and scalability, reaches 20% of the number of test cases in the group during the test cycle, the system test team reexecutes all the test cases in that group in this cycle after the defects are presumed to be fixed. Consequently, the duration of the test cycle is extended. Similarly, if the number of new test cases increases by
10% of the system test cases, the test cycle is extended to document the additional test cases.
- The software development group initiates an RCA during the test
- Action cycle if the total number of failed test cases reaches some preset values as shown in Table 12.4. For example, if 25% of all test cases executed fail in a single week from a single group, then the development team performs an RCA. The system test group initiates an RCA if the number of new test cases increases by 10% of the total number of test cases designed before the test cycle was started.

<!-- p.406 -->
- SYSTEM TEST PLANNING AND AUTOMATION
TABLE 12.4
- Test Case Failure Counts to Initiate RCA in Test Cycle 1
- Test Case Failure Count (%)
- Single Week
- Cumulative Weeks
Single test group
All test groups
- The test cycle is considered to have completed when the fol-
- Exit Criteria lowing predicates hold: (i) new test cases are designed and documented for those defects that were not detected by the existing test case, referred to as test case escapes; (ii) all test cases are executed at least once; (iii) 95% of test cases pass;
and (iv) all the known defects are in the closed state.
Remark 3.
- Test case escapes occur because of deficiencies in the test design process. They are identified when test engineers find defects or when they encounter conditions that are not described in the plan. This happens by accident or when a new test scenario occurs to test engineers while executing the planned test cases.
As test engineers learn more about the product, they develop innovative ways to test the product and find new defects. These test cases had escaped from the test case design effort, which is also known as side effects [12].
Remark 4.
- A software development group may take more time to fix defects that cause the failure of 5% of test cases. In that case there is no point in waiting for the fix and indefinitely delaying the completion of the first test cycle until an additional
3% of test cases pass in order to achieve the stated goal of 98% passed test cases set out for the first test cycle. It is indeed the case that some defects take much more time to be fixed, and some are deferred until the next software release. It is advisable to exit from the first test cycle to start the second cycle for effective and efficient utilization of resources. In any case, our strategy in the second test cycle is to execute all the test cases, which includes those failed 5% of test cases as well.
- The fixes for the defects found in the first test cycle are verified

**Test Cycle 2** in the second test cycle. One of the four possibilities occurs for each modification while fixing a defect: (i) the defect is fixed without introducing a new defect; (ii) the defect is fixed, but something working is broken; (iii) neither the defect is fixed nor new defects are introduced; and (iv) the defect is not fixed, but something else is broken. Moreover, all the entry criteria may not be satisfied before the start of the first test cycle, which may be resolved by cross-functionality groups during the execution of the first test cycle. Sometimes, a demanding customer may cause a last-minute feature check-in before the start of the second test cycle; otherwise, the customer will not deploy the product. It is desirable to reexecute every test case during the second test cycle to ensure that those changes did not adversely

<!-- p.407 -->
- 12.7 TEST EXECUTION STRATEGY impact the quality of the software due to those uncertainties. The six characteristic parameters of the second test cycle are described below.
- All test cases are executed once again to ensure that there is no
- Goals collateral damage due to the fixes applied in the first test cycle. The number of passed test cases are maximized, ensuring that 99% of the test cases have passed at the end of the second test cycle.
- The system test group accepts software images every two
- Assumption weeks. This is because the system is relatively stable after having gone through the first test cycle.
- Test cases are executed according to the prioritization strat-
- Test Execution egy for this test cycle explained in Section 12.7.5.
- At any instant in the test cycle, if the total
- Revert and Extension Criteria number of failed test cases reaches 10% of the total number of test cases to be executed, the system test team stops testing. The test cycle is restarted from the beginning after the development team claims that the defects have been fixed. If more than one unique crash is observed during this test cycle, the system test team runs regression tests after the crash defects are fixed. This means that the duration of the test cycle is extended. If the number of failed test cases reaches 10% of the total number of tests in a group during the test cycle, the system test team reexecutes all the test cases from that group in this test cycle after the defects are claimed to be fixed. Therefore, the duration of the test cycle needs to be extended.
The test cycle is extended to document the additional test cases if the number of new test cases increases by 5% of the total number of test cases.
- The software development group initiates an RCA during the test
- Action cycle if the counts of failed test cases reach some preset values as shown in
Table 12.5. For example, if 15% of all test cases executed in a single week from a single group fail, then the development team performs an RCA.
- The system test group initiates an RCA if the number of new test cases is increased by 5% of the total number of test cases before the start of the second test cycle. A specific explanation is given if new test cases are added during the first test cycle and also new test cases are added during the second test cycle.
TABLE 12.5
- Test Case Failure Counts to Initiate RCA in Test Cycle 2
- Test Case Failure Count (%)
- Single Week
- Cumulative Weeks
Single test group
All test groups

<!-- p.408 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- The test cycle is considered to have completed when the fol-
- Exit Criteria lowing hold: (i) new test cases are designed and documented for those defects that were not detected by the existing test case, (ii) all test cases are executed at least once, (iii) 98% of test cases pass, and (iv) all the known defects are in the closed state.
Remark 5.
- One of the exit criteria is that 98% of test cases must pass, which is higher than the first test cycle. Once again, there is no point for test engineers to wait for the fixes and indefinitely postpone the completion of the second test cycle until another 1% of the failed test cases are passed in order to achieve the 99% pass goal set before the start of the second test cycle.
- In the third and final test cycle, a selected subset of test cases of

**Test Cycle 3** the original test suite is reexecuted to ensure that the software is stable before it is released to the customer. The objective of this test cycle is to execute all the selected test cases against a single software image.
- A selected subset of test cases from the test suite are reexecuted.
- Goals
The process of selecting test cases for this test cycle has been explained in Section
12.7.4. At the end of the cycle, the software is released to the customer. Therefore,
100% of the selected test cases should pass.
- The system test group accepts just one software image at the
- Assumption beginning of the test cycle. In exceptional circumstances, the system test group may accept a second image during this cycle, but it should not be less than three weeks before the end of the test cycle.
- Test cases are executed according to the prioritization strat-
- Test Execution egy for this test cycle explained in Section 12.7.5.
- At any instant during the test cycle, if the
- Revert and Extension Criteria total number of failed test cases exceeds 5% of the total number of test cases to be executed, the system test team stops testing. Testing is also stopped if a single crash is observed. The test cycle restarts from the beginning after the development team claims that the defects have been fixed, since this is the final test cycle before the release. All the selected test cases need to be reexecuted to ensure that there is no collateral damage due to the fix. Therefore this test cycle can be terminated and restarted again, but not extended.
- The final test cycle is considered to have completed if all of
- Exit Criteria these predicates hold: (i) all the selected test cases are executed; (ii) the results of all the tests are available; (iii) 98% of test cases pass; (iv) the 2% failed test cases should not be from stress, performance, scalability, and load and stability test groups; (v) the system does not crash in the final three weeks of testing; and (vi) the test report is completed and approved. The test report summarizes the test

<!-- p.409 -->
- 12.8 TEST EFFORT ESTIMATION results of all the three test cycles, performance characteristics, scaling limitations (if any), stability observations, and interoperability of the system.
Remark 6.
- One of the exit criteria is that 98% of test cases must pass in the third test cycle. One can ask: Why is it not 100%? This was the goal set before the start of the third test cycle. It must be noted that the exit criteria of the final test cycle are influenced by a trade-off among time, cost and quality. As Yourdon
[13] has argued, sometimes less than perfect is good enough. Only business goals and priority determine how much less than perfect is acceptable. Ultimately, the exit criteria must be related to the business goals of the organization. Exit criteria are generally not based solely on quality; rather, they take into consideration the innovation and timeliness of the product to be released to the market. Of course, for any mission-critical application, the pass rate of system test cases must be 100%.
- Our experience told us that fewer than three test cycles is not good enough to give us much confidence in a large software system unless everything works to perfection as planned—which is a rare case. By "perfection" we mean that (i) the product does not change apart from the defect fixes, (iii) the fixes work as intended, and (iii) the test engineers do not add any new test cases. Rarely are these three conditions satisfied. More than three test cycles can be scheduled with appropriate exit criteria in terms of increasing percentage of test cases passing in successive test cycles. However, more than three test cycles incurs a much higher cost, while delaying the launch of a product "just in time" to the market. Management does not want to delay the launch of a product unless it is a mission-critical project, where the goal is to have a zero-defect product. It is better to plan for three-cycle-based system testing but skip the third test cycle if there is no need. On the other hand, it is not desirable to budget for two test cycles and fall behind when the software is of low quality.

#### TEST EFFORT ESTIMATION
The system test group needs to estimate testing effort to produce a schedule of test execution. Intuitively, testing effort defines the amount of work that needs to be done. In concrete terms, this work has two major components:
- The number of test cases created by one person in one day
- The number of test case executed by one person in one day
The above components are also referred to as test productivity. Unfortunately, there is no mathematical formula to compute the test productivity numbers. Rather, the test effort data are gathered by measuring the test creation and execution time in real projects by taking a microscopic view of real testing processes. If productivity data are collected for many test projects, an average test productivity measure can be estimated. Our experience on this issue is discussed in this section.
- In the planning stage it is natural to estimate the cost of the test and the time to complete the test. Together the two parameters cost and time are called test effort.

<!-- p.410 -->
- SYSTEM TEST PLANNING AND AUTOMATION
In most cases, estimation of the system test effort is combined with estimation of the entire software project. However, it is useful to separate the test effort estimate from the estimate of the entire project so that enough time is allocated to plan for the system testing from the beginning and conduct it as soon as the entry criteria are satisfied. The three key factors in estimating test effort are as follows:
- 1. Number of test cases to be designed for the software project
- 2. Effort required to create a detailed test case
- 3. Effort required to execute a test case and analyze the result of execution
Some other factors affecting the test effort are as follows:
- Effort needed to create test environments
- Effort needed to train test engineers on the details of the project
- Availability of test engineers for system testing as they are needed
- We now discuss the ways to estimate the key factors affecting test effort. Test planners rely on their past experience in testing similar projects and a thorough knowledge of the current project to provide accurate estimation of the above three key items.

#### Number of Test Cases
It is useful to understand the commonly used term "test case" before it is used for estimation. The granularity of test cases has a significant impact on the estimation of the number of test cases needed. For example, one person may use the term test case to mean one atomic test step, which is just a single input–output interaction between the tester and the SUT. Another person may use the same term test case to mean hundreds of test steps. Our definition of test case is independent of the number of test steps needed to construct a test case. The granularity of a test case is tightly coupled with the test objective, or purpose. A simple test case typically contains 7–10 test steps, while a complex test case can easily contain 10–50 test steps. The test steps are atomic building blocks which are combined to form a test case satisfying a well-defined objective. We discuss several ways to estimate the number of test cases.
- It is straightforward to estimate

**Estimation Based on Test Group Category** the number of test cases after the test suite structure and the test objectives are created, as discussed in Section 12.5, by simply counting the number of test objectives. However, this will give an underestimation of the total number of test cases designed by the end of the system test execution cycle. This is because as system testing progresses with the initially estimated and designed test cases, test engineers want to observe additional behavior of the system due to their observations of some unforeseen failures of the system. The number of test cases used by the end of the system testing phase is more than its initial estimation. A more accurate estimation of the number of test cases for each group is obtained by adding a "fudge factor"
of 10–15% to the total number of test objectives identified for the group. On the

<!-- p.411 -->
- 12.8 TEST EFFORT ESTIMATION one hand, underestimation of the number of test cases causes reduced allocation of resources to system testing at its beginning. However, it demands more resources when the need is felt, causing uncontrollable project delay. On the other hand, overestimation of the number of test cases leads to their inefficient utilization. For pragmatic reasons, for any moderate-size, moderate-risk testing project, a reasonable factor of safety, in the form of a fudge factor, needs to be included in the estimate in order to provide a contingency for uncertainties.
- The test team leader can generate a table consisting of test (sub)groups and for each (sub)group the estimated number of test cases. An additional column may be included for time required to create and time required to execute the test cases, which are discussed later in Sections 12.8.2 and 12.8.3, respectively.
Example: FR–ATM PVC Service Interworking.
- Let us consider the FR–ATM
PVC service interworking example discussed in Chapter 11. A test effort estimation is given in Table 12.6 based on the test categories and FrAtm structure discussed in Chapter 11. The first column is estimated based on the number of test objectives identified for the system. The procedure to obtain the estimations is given below. The estimation of the next two columns of Table 12.6 are discussed in
Sections 12.8.2 and 12.8.3, respectively.
- One test case is required to test the attribute for each configurable attribute of the FrAtm component. Therefore, we estimate that 40 test cases will be required to test the configuration functionality with our assumption of 40 configuration attributes. Similarly, 30 test cases need to be created in order to test the monitoring feature with our assumption that 30 monitoring attributes are available in the implementation of an FrAtm component. The configuration and monitoring attributes information should be available in the functional specification of the
TABLE 12.6
- Test Effort Estimation for FR–ATM PVC Service Interworking
- Estimated Number
- Person-Day
- Person-Day
Test (Sub)Groups
- of Test Cases to Create to Execute
Configuration
Monitoring
Traffic Management
Congestion
SIWF Translation Mode Mapping
Alarm
Interface
- 44(4 + 40)
Robustness
Performance
Stress
Load and stability
- 150(60 + 90)
Regression
Total

<!-- p.412 -->
- SYSTEM TEST PLANNING AND AUTOMATION
FrAtm component. The traffic management test cases are estimated based on the number of QoS parameters to be mapped from FR to ATM, which is approximately 3. The number of interface tests is estimated based on the number of RF and ATM cards supported by the FrAtm component, which is 9. One test case needs to be created for each interface card. Therefore, 9 test cases are estimated for the interface test group. Forty-four test cases are estimated for robustness group, 4 for the FrAtm subgroup and 40 for boundary value tests. One boundary value test case needs to be designed for each configuration attribute. Therefore, we estimated
40 test cases for boundary value functionality testing. Performance test cases are estimated based on the following assumptions:
- Delay measurement for FrAtm with 3 types of ATM cards. This requires us to design 3 test cases.
- Delay measurement for FrAtm with 6 types of FR cards. Therefore, we need to design 6 test cases.
- Throughput measurement using one FR card one at a time. There are 6 types of FR cards, and thus we need 6 test cases.
- Throughput measurement using one ATM card at a time. There are 3 types of ATM cards, and thus we need 3 test cases.
The estimated number of test cases for performance testing may change if the combinations of cards are considered with different objectives. Finally, a number of test cases for regression testing are selected from the existing FR and ATM test suites. For simplicity, we assume that 60 and 90 test cases are selected from the existing FR and ATM test suites, respectively.
- The concept of function points is used

**Estimation Based on Function Points** to estimate resources by analyzing a requirements document. This methodology was first proposed by A. J. Albrecht in 1979 [14, 15]. The function point method is becoming more popular in the industry, though it is felt that it is still in an experimental state. The central idea in the function point method is as follows:
Given a functional view of a system in the form of the number of user inputs, the number of user outputs, the number of user on-line queries, the number of logical files, and the number of external interfaces, one can estimate the project size in number of lines of code required to implement the system and the number of test cases required to test the system.
- Albrecht [14] has shown that it is useful to measure a software system in terms of the number of "functions" it performs and gave a method to "count" the number of those functions. The count of those functions is referred to as function points. The function point of a system is a weighted sum of the numbers of inputs, outputs, master files, and inquiries produced to or generated by the software. The four steps of computing the function point of a system are described below:

**Step 1:**
- Identify the following five types of components, also known as "user function types," in a software system and count them by analyzing the requirements document:

<!-- p.413 -->
- 12.8 TEST EFFORT ESTIMATION
- Number of external input types (NI): This is the distinct number of user data or user control input entering the boundary of a system.
- Number of external output types (NO): This is the distinct number of user data or control output type that leaves the external boundary of the system.
- Number of external inquiry types (NQ): This is the distinct number of unique input–output combinations, where an input causes and gener- ates an immediate output. Each distinct input–output pair is considered as an inquiry type.
- Number of logical internal file types (NF): This is the distinct number of major logical groups of user data or control information in the system. Each logical group is treated as a logical file. These groups of data are generated, used, and maintained by the system.
- Number of external interface file types (NE): This is the distinct num- ber of files passed or shared between systems. Each major group of data or control that leaves the system boundary is counted as an external interface file type.

**Step 2:**
- Analyze the complexity of each of the above five types of user functions and classify those to three levels of complexity, namely simple, average, or complex. For example, the external input types are simple, the logical internal file types have average complexity, and the number of external interface file types are complex in nature.
- A weighting factor is associated with each level of complexity for each type of user function. Two types of user functions with the same level of complexity need not have the same weighting factor. For example, simple external inputs may have a weighting factor of 3, whereas simple external inquiry types may have a weighting factor of 4. Let WFNI denote the weighting factor of external input types, WFNO denote the weighting factor of external output types, and so on. Now, the unadjusted, or crude, function point, denoted by UFP, is computed as
- UFP = WFNI × NI + WFNO × NO + WFNQ × NQ
- + WFNL × NL + WFNE × NE
- Compute the unadjusted function point by using the form shown in
- Table 12.7.

**Step 3:**
- Albrecht [14] has identified 14 factors that affect the required develop- ment effort for a project. A grade—between 0 and 5—is assigned to each of the 14 factors for a certain project, where 0 = not present or no influ- ence if present, 1 = insignificant influence, 2 = moderate influence, 3 = average influence, 4 = significant influence, and 5 = strong influence.
- The sum of these 14 grades is known as the processing complexity adjustment (PCA) factor. The 14 factors are listed in Table 12.8.

<!-- p.414 -->
- SYSTEM TEST PLANNING AND AUTOMATION
TABLE 12.7
- Form for Computing Unadjusted Function Point
- Complexity (Use One Item in Each Row)
No.
- Identifier
- Simple
- Average
- Complex
- Total
- — × 3 = —
- — × 4 = —
- — × 6 = —
- NI
- — × 4 = —
- — × 5 = —
- — × 7 = —
- NO
- — × 7 = —
- — × 10 = —
- — × 15 = —
- NQ
- — × 5 = —
- — × 7 = —
- — × 10 = —
- NF
- — × 3 = —
- — × 4 = —
- — × 6 = —
- NE
- Total(UFP)
TABLE 12.8
- Factors Affecting Development Effort
1. Requirement for reliable backup and recovery
2. Requirement for data communication
3. Extent of distributed processing
4. Performance requirements
5. Expected operational environment
6. Extent of on-line data entries
7. Extent of multiscreen or multioperation data input
8. Extent of on-line updating of master files
9. Extent of complex inputs, outputs, on-line queries, and files
10. Extent of complex data processing
11. Extent that currently developed code can be designed for reuse
12. Extent of conversion and installation included in the design
13. Extent of multiple installations in an organization and variety of customer organizations
14. Extent of change and focus on ease of use

**Step 4:**
- Now, we compute the function point (FP) of a system using the following empirical expression:
- FP = UFP × (0.65 + 0.01 × PCA)
- By multiplying the unadjusted function point, denoted by UFP, by the expression 0.65 + 0.01 × PCA, we get an opportunity to adjust the func- tion point by ±35%. This adjustment is explained as follows. Let us analyze the two extreme values of PCA, namely 0 and 70 ( = 14 × 5):
- PCA = 0 :
- FP = 0.65 × UFP
- PCA = 70 :
- FP = UFP × (0.65 + 0.01 × 70) = 1.35 × UFP
- Therefore, the value of FP can range from 0.65 × UFP to 1.35 × UFP.
- Hence, we adjust the value of FP within a range of ±35% by using intermediate values of PCA.

<!-- p.415 -->
- 12.8 TEST EFFORT ESTIMATION
- The function point metric can be utilized to estimate the number of test cases in the following ways:
- Indirect Method: Estimate the code size from the function points and then estimate the number of test cases from the code size.
- Direct Method: Estimate the number of test cases directly from func- tion points.
- The function points of a software system are computed by

**Indirect Method** examining the details of the requirements of the system from the requirement database. At the time of such a computation, the programming language in which the system will be implemented may not be known. Implementation of the system in different programming languages will produce different measures of line of code (LOC). Therefore, the choice of a programming language has a direct impact on the LOC metric. Capers Jones [16] gave a relationship between function points and the code size of a software system. Specifically, he gave the number of LOC per function point for a number of programming languages as shown in
Table 12.9.
- Given the total number of function points for a system, one can predict the number of LOC for a software system by making an assumption of a programming language in implementing the system. At this point, there is a need to utilize one's experience in estimating the number of test cases to be designed for system testing. This estimation practice varies among organizations and even within the same organization for different categories of software systems.
- The 30 year empirical study of Hitachi Software [11] gives a standard of one test case per 10–15 LOC. A system with 100 function points and implemented in C will produce a code size of 100 × 128 = 12,800 lines. Test cases numbering between 850 and 1280 are designed for system-level testing of the software system under consideration. It must be remembered that these test cases do not include those test cases needed for unit testing and integration testing. This is because the test engineers in the system test group must be unbiased and never reuse the test cases of the programmers. Instead, the system testing team designs the test cases from the scratch.
TABLE 12.9
- Empirical Relationship between
Function Points and LOC
Programming Language
- Average LOC/FP
Assembly language
C
COBOL
FORTRAN
C++
Visual Basic

<!-- p.416 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- Capers Jones [16] gave a direct relationship between function

**Direct Method** points and the total number of test cases created as
- Total number of test cases = (function points)1.2
The number of test cases estimated above encompasses all forms of testing done on a software system, such as unit testing, integration testing, and system testing.
It does not distinguish system test size from total testing effort.
- Now it is useful to compare the test estimation method used by Hitachi Software [11] and the Caper Jones method [16]. The method used by Hitachi Software estimates the number of test cases by considering code size in number of LOC, whereas Caper Jones estimates the number of test cases by considering function points. We start with a certain number of function points and estimate the code size therefrom for a meaningful comparison. For example, we have considered 100 function points in the two preceding examples. Next, we derive the LOC information by assuming a certain programming language to be able to apply to the
Hitachi Software method. Assuming that our target language is C, the estimated number of LOC to be produced in C is 100 × 128 = 12,800 LOC. The method adopted by Hitachi Software produces 850–1280 test cases to test a system with
12,800 LOC, whereas the Caper Jones method estimates 251 test cases. Note that there is a four- to five-fold difference between the number of test cases estimated by the two methods. The difference is interpreted as follows: The Japanese software industry (e.g., Hitachi Software) uses the term test point rather than test case, and a test point is similar to a test step. A test case normally contains between 1 and 10 test steps. The number of test cases estimated by using the
Hitachi Software method represents the number of test steps (or test points). Now, if we assume that a test case contains an average of five test steps, the number of test cases estimated by the Hitachi Software method is between 170 and
256, and this range is closer to 251—the number estimated by the Caper Jones method.

#### Test Case Creation Effort
It is necessary to allocate time to create test cases after the test suite structure and the test objectives are identified. On average, the productivity of the manual test case creation is summarized in Table 12.10. The time represents the duration from the entry to the create state to the entry to the released state of the state transition diagram of a test case discussed in Chapter 11.
TABLE 12.10
- Guidelines for Manual Test Case Creation Effort
- Average Number of Test
Size of Test Case
- Cases per Person-Day
Small, simple test case (1–10 atomic test steps)
Large, complex test case (10–50 atomic test steps)

<!-- p.417 -->
- 12.8 TEST EFFORT ESTIMATION
- The activities involved in creating test cases have been discussed in detail in
Chapter 11 and are summarized here:
- Reading and understanding the system requirements and functional speci- fications documents
- Creating the test cases
- Entering all the mandatory fields, including test steps, and pass–fail criteria
- Reviewing and updating the test case
- The skill and effectiveness of a test engineer are significant factors that influence the estimation of test case creation. We assume in our guideline provided in
Table 12.10 that a test engineer is skilled in developing test cases, that is, he or she has four to six years of prior experience in developing test cases in the relevant area of expertise. Caper Jones [17] estimated that test cases are created at a rate of 30–300 per person-month. In other words 1.5–15 test cases can be created by one person in one day. Our estimation of creating test cases for each group of
FR–ATM service interworking is given in the third column of Table 12.6 based on the guidelines provided in Table 12.10.

#### Test Case Execution Effort
The time required to execute a test case depends on the complexity of the test case and the expertise of the executer on the subject matter of the system. Arguably, the test cases in the telecommunications area are the most complex ones and require understanding configuration of switches, routers, and different protocols. In any case, one must consider the following factors in order to estimate the work effort for manual test execution:
- Understanding the test cases if the test cases have not been created by the executer
- Configuring the test beds
- Executing the test steps and evaluating the test steps
- Determining the execution status (pass–fail) of the test case
- Logging of test results in the test factory database
- Collecting and analyzing the data if performance and stress–load test cases are being executed
- Updating the test case in the test factory, as discussed in Chapter 11
- In the event of a failure, performing the following tasks:
- Trying to reproduce the failure
- Executing different scenarios related to the failure observed
- Collecting details of the configuration, logs, and hardware configuration
- Filing a defect report in the defect tracking system

<!-- p.418 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- If the software developers cannot reproduce a failure, following up with them in debugging and localizing the problem
- Intuitively—and it can also be observed—the test execution rate is linearly proportional to the pass rate of test cases. In other words, if the test case failure rate is high, it slows down the test case execution rate. This is because a test engineer needs to help the developers in replicating the problem and in identifying the root cause of the problem by trial and error, which takes away a lot of time from execution of test cases.
- We have summarized, based on our experience, the execution rate of test cases for both new and regression tests in Tables 12.11 and 12.12, respectively.
The execution time for newly created test cases is different than the time for the regression test. The difference is due to the fact that the regression test cases were run before, and their test steps and pass–fail criteria were validated earlier.
However, if a test engineer has not executed a particular group of regression tests before, he may have to spend more time in understanding the tests and in setting up the test bed in order to execute the assigned regression tests. As a consequence, the execution time for the regression test is almost the same as that of the newly created test case for an inexperienced engineer. Therefore, test automation must be considered for regression tests, which is discussed in a later section of this chapter.
- Our estimation of test case execution for each group of FR–ATM service interworking is given in the fourth column of Table 12.6 based on the guidelines provided in Tables 12.11 and 12.12. It may be noted that if automated regression tests are available, the total execution time could have been reduced.
TABLE 12.11
- Guidelines for Manual Test Case Execution Effort
- Average Number of Test
Size of Test Case
- Cases per Person-Day
Small, simple test case (1–10 atomic test steps)
Large, complex test case (10–50 atomic test steps)
TABLE 12.12
- Guidelines for Estimation of Effort to Manually Execute Regression Test Cases
- Average Number of Regression
- Test Cases per Person-Day
- Did Not Execute
- Test Cases
Size of Test Case
- Test Cases Earlier
- Executed Earlier
Small, simple test case (1–10 atomic test steps)
Large, complex test case (10–50 atomic test steps)

<!-- p.419 -->
- 12.9 SCHEDULING AND TEST MILESTONES

#### SCHEDULING AND TEST MILESTONES
For reasons of economy and to meet contractual deadlines, it is important to outline a schedule and the milestones for the test project. Organizations are constrained to release products within the time frame recommended by their marketing and sales departments because of today's high competitiveness in the market. The system test group is constrained to distribute its testing effort to accommodate the marketing requirement to release the product within a prescribed time frame. One must consider different avenues to complete the system testing phase on time without much delay in product delivery and without compromising the quality of a product. In scheduling the activities in system testing, the leader of the system test group attempts to coordinate the available resources to achieve the projected productivity. The leader considers any interdependency among tasks and schedules the tasks in parallel whenever possible. The milestones, reviews, and test deliverables are specified in the test schedule to accurately reflect the progress of the test project.
- Scheduling system testing is a portion of the overall scheduling of a software development project. It is merged with the overall software project plan after a schedule for system testing is produced. It is essential to understand and consider the following steps in order to schedule a test project effectively:
- Develop a detailed list of tasks, such as:
- Procurement of equipment to set up the test environments
- Setting up the test environments
- Creation of detail test cases for each group and subgroup in the test factory
- Creation of a test suite in the test factory
- Execution of test cases during the system test cycles
- Writing the final test report after completion of system testing
- List all the major milestones needed to be achieved during the test project, such as:
- Review of the test plan with cross-functional team members
- Completion of the approved version of the test plan
- Review of the newly created test cases and the chosen test cases for regression testing
- Completion of test cases; all test cases are in their released states so that those can be a part of a test suite, as discussed in Chapter 11
- Creation of the test suite to be executed, as discussed in Chapter 11
- Preparation of test environments
- Date of entry criteria readiness review meeting
- Official release of the software image to system test team
- Start of first system test cycle

<!-- p.420 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- End of first system test cycle
- Start of second system test cycle
- End of second system test cycle
- Start of final system test cycle
- End of final system test cycle
- Final test report delivery date
- Identify the interdependencies among the test tasks and any software mile- stones that may influence the flow of work, such as official release of the software image to the system test group. In addition, identify the tasks that can be performed concurrently. Some examples of concurrent implemen- tations of test tasks are as follows:
- Test beds can be set up concurrently with the creation of test cases.
- Creation of test cases in different groups can be done concurrently.
- Test cases from different groups can be concurrently executed on dif- ferent test beds.
- Identify the different kinds of resources and expertise needed to fulfill each task on the list.
- Estimate the quantity of resources needed for each task, such as equipment and human resources, as discussed earlier in this chapter.
- Identify the types and quantities of resources available for this testing project, such as:
- Human resources: persons available and their dates of availability, part- or full-time availability of each individual human resource, and area of expertise of each individual human resource
- Hardware/ software resources: availability of all the hardware/software to build the test environment as discussed in Section 12.6
- Assume that the rest of the resources will be available by certain dates.
- Allocate the resources to each task. This allocation is done task by task in sequence, starting backward from the end date of the test project.
- Schedule the start and end dates of each task. For example, the test exe- cution task can be based on the estimates discussed in Section 12.8.3.
- Allow delays for unforeseen events, such as illness, vacation, training, and meetings.
- At this point insert the rest of the milestones into the overall schedule. You may have to adjust the resource allocation and the schedule dates.
- Determine the earliest and the latest possible start date and end date for each task by taking into account any interdependency between tasks identified earlier.
- Review the schedule for reasonableness of the assumptions. At this stage, it is a good idea to ask "what if" questions. Analyze and change the schedule through iterations as the assumptions change.

<!-- p.421 -->
- 12.9 SCHEDULING AND TEST MILESTONES
- Identify the conditions required to be satisfied for the schedule. In addition, identify the contingency plan to be prepared for a possibility that those conditions are not met. For example, if it is not possible to hire a full-time test engineer by a certain date, one should go for a contractor or move in other test engineers from a different project.
- Document the assumptions, such as (i) new test engineer must be hired by a certain date, (ii) new equipment must be available by a certain date, and
- (iii) space availability to set up the test environment.
- Review the schedule with the test team and get their feedback. The schedule may not be met without their active participation.
- The test effort estimate and schedule need to go through a few rounds of iterations in order to make them reliable. A good software tool available in the market is valuable to juggle the test schedule. A major problem the test team leader may encounter from management is how to shorten the test case execution time. Some tasks might be completely eliminated by reducing the scope and depth of testing. If not possible, one may include skilled test professionals with high proficiency, ask people to work overtime, and add more people and test beds.
Another way to reduce the execution time is to automate all the test cases upfront so that execution time is reduced drastically.
- A Gantt chart is often used to represent a project schedule that

**Gantt Chart** includes the duration of individual tasks, their dependencies, and their ordering. A typical Gantt chart graphically displays the start and end points of each task—the total duration needed to complete each task. As the project progresses, it displays the percentage of completion of each task. It allows the planner to assess the duration of a project, identify the resources needed, and lay out the order in which tasks need to be carried out. It is useful in managing the dependencies between tasks. It is widely used for project planning and scheduling in order to:
- Assess the time characteristics of a project
- Show the task order
- Show the link between scheduled tasks
- Define resources involved
- Monitor project completion
- In a Gantt chart, each task takes one row. Dates run along the top in increments of days, weeks, or months, depending on the length of the project. The expected time for each task is represented by a horizontal rectangle or line. Tasks may overlap or run in sequence or in parallel. Often the project has important events, and one would want to show those events on the project timeline. For example, we may wish to highlight when a prototype is completed or the date of a test plan review. One can enter these on a Gantt chart as milestone events and mark them with a special symbol, often a diamond. The tasks should be kept to a manageable number (no more than 15 or 20) during the construction of a Gantt chart so that the chart fits on a single page. More complex projects

<!-- p.422 -->
- SYSTEM TEST PLANNING AND AUTOMATION may require subordinate charts which detail the timing of all the subtasks of the main tasks. It often helps to have an additional column containing numbers or initials which identify the team member responsible for the task for team projects.
Remark.
- The idea of a Gantt chart was originally proposed in 1917 by the American engineer Henry L. Gantt. He developed the first Gantt chart to be used in production flow planning. Accepted as a commonplace project management tool today, it was an innovation of worldwide importance in the 1920s. Gantt charts have been successfully used in large construction projects such as the Hoover Dam project started in 1931 and the interstate highway network started in 1956.
Example: FR–ATM PVC Service Interworking.
- Let us consider the FR–ATM
PVC service interworking example discussed in Chapter 11. A high-level test schedule for this test project is shown in Figure 12.2 using the Gantt chart. We made the following assumptions in planning the test schedule:
- Four test engineers: Alex, Rohan, Inu, and Lucy are available for this project from day 1, and Alex is the test team leader for this project.
- All four engineers are well trained to generate test cases in the test factory.
- All of them are knowledgeable in the area of FR and ATM protocol.
- It took five days for Alex to develop the test plan for this project.
ID
- Task Name
- Duration
- Start
- Finish
- December
- January
- February
- March
- April
- Alex
- Development of the test plan
- 5 days
- Jan 3
- Jan 7
- 1/7
- Review the test plan
- 0 days
- Jan 7
- Jan 7
- Alex
- Update the test plan
- 1 day
- Jan 10
- Jan 10
- 1/10
- Test plan approved
- 0 days
- Jan 10
- Jan 10
- Lucy
- Procurement of equipment
- 7 days
- Jan 11
- Jan 19
- Lucy
- Set up the test environment
- 10 days
- Jan 20
- Feb 2
- Alex,Inu,Rohan
- Creation of test cases in test factory
- 18 days
- Jan 11
- Feb 3
- 2/3
- Review the test cases
- 0 days
- Feb 3
- Feb 3
- Alex,Rohan,Inu,
- Update the test cases in test factory
- 4 days
- Feb 4
- Feb 9
- 2/9
- Test cases are in released state
- 0 days
- Feb 9
- Feb 9
- Rohan,Lucy,Inu,
- Creation of test suite in test factory
- 1 day
- Feb 10
- Feb 10
- Alex
- Entrance criteria readiness meeting
- 1 day
- Feb 11
- Feb 11
- 2/14
- Official release of S/W to system test
- 0 days
- Feb 14
- Feb 14
- 2/14
- Start of first test cycle
- 0 days
- Feb 14
- Feb 14
- Alex,Rohan,Lucy,Inu
- First test cycle
- 15 days
- Feb 14
- Mar 4
- 3/4
- End of first test cycle
- 0 days
- Mar 4
- Mar 4
- 3/4
- Start of second test cycle
- 0 days
- Mar 4
- Mar 4
- Alex,Rohan,Inu,Lucy
- Second test cycle
- 15 days
- Mar 7
- Mar 25
- 3/25
- End of second test cycle
- 0 days
- Mar 25
- Mar 25
- 3/25
- Beta release criteria review meeting
- 0 days
- Mar 25
- Mar 25
- Release the software to beta customer 1 days
- Mar 28
- Mar 28
- Alex
- 3/28
- Start of third test cycle
- 0 days
- Mar 28
- Mar 28
- Alex,Rohan,Inu,Lucy
- Third test cycle
- 5 days
- Mar 29
- Apr 4
- 4/4
- End of third test cycle
- 0 days
- Apr 4
- Apr 4
- Alex,Rohan
- Test report preparation
- 4 days
- Apr 5
- Apr 8
- Release criteria review meeting
- 0 days
- Apr 8
- Apr 8
- 4/8
- Alex
- Release the software to the customer
- 1 day
- Apr 13
- Apr 13
Figure 12.2
- Gantt chart for FR–ATM service interworking test project.

<!-- p.423 -->
- 12.10 SYSTEM TEST AUTOMATION
- No one has any plans to take a vacation during the system testing period.
- Test equipment is available for this test project.
- The test environment setup and the creation of test cases are done concurrently. Lucy is assigned to set up the test beds whereas the rest of the engineers are assigned to design test cases. We have estimated approximately 35 person-days to create 168 test cases, excluding the regression test case as given in Table 12.6.
Therefore, we have allocated 18 days to design the test cases distributed among three test engineers, Alex, Inu, and Rohan, with a combined 54 person-days.
This includes training and understanding of the FR–ATM service internetworking protocol. The first test cycle is started after the entry criteria are verified at the readiness review meeting. According to our estimation, it will take 60 person-days to execute all the selected 318 test cases, including the regression tests. Therefore, we have allocated 15 days to execute all the test cases by four test engineers, Alex, Inu, Rohan, and Lucy, with a combined resource of 60 person-days. After the second test cycle, the software is scheduled to be released to beta customers. A subset of the test cases is selected for regression testing in the final test cycle. Therefore, only one week is allocated for this task. The software is released to the customers after the final test report is created and reviewed.

#### SYSTEM TEST AUTOMATION
It is absolutely necessary for any testing organization to move forward to become more efficient, in particular in the direction of test automation. The reasons for automating test cases are given in Table 12.13. It is important to think about automation as a strategic business activity. A strategic activity requires senior management support; otherwise it will most likely fail due to lack of funding. It should be aligned with the business mission and goals and a desire to speed up delivery of the system to the market without compromising quality. However, automation is a long-term investment; it is an on-going process. It cannot be achieved overnight;
expectation need to be managed to ensure that it is realistically achievable within a certain time period.
TABLE 12.13
- Benefits of Automated Testing
1. Test engineer productivity
2. Coverage of regression testing
3. Reusability of test cases
4. Consistency in testing
5. Test interval reduction
6. Reduced software maintenance cost
7. Increased test effectiveness

<!-- p.424 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- The organization must assess and address a number of considerations before test automation can proceed. The following prerequisites need to be considered for an assessment of whether or not the organization is ready for test automation:
- The system is stable and its functionalities are well defined.
- The test cases to be automated are unambiguous.
- The test tools and infrastructure are in place.
- The test automation professionals have prior successful experience with automation.
- Adequate budget has been allocated for the procurement of software tools.
- The system must be stable enough for automation to be meaningful. If the system is constantly changing or frequently crashing, the maintenance cost of the automated test suite will be rather high to keep the test cases up to date with the system. Test automation will not succeed unless detailed test procedures are in place. It is very difficult to automate a test case which is not well defined to be manually executed. If the tests are executed in an ad hoc manner without developing the test objectives, detailed test procedure, and pass–fail criteria, then they are not ready for automation. If the test cases are designed as discussed in Chapter 11, then automation is likely to be more successful.
- The test engineers should have significant programming experience. It is not possible to automate tests without using programming languages, such as Tcl (Tool command language), C, Perl, Python, Java, and Expect. It takes months to learn a programming language. The development of an automation process will fail if the testers do not have the necessary programming skills or are reluctant to develop it.
Adding temporary contractors to the test team in order to automate test cases may not work. The contractors may assist in developing test libraries but will not be able to maintain an automated test suite on an on-going basis.
- Adequate budget should be available to purchase and maintain new software and hardware tools to be used in test automation. The organization should keep aside funds to train the staff with new software and hardware tools. Skilled professionals with good automation background may need to be added to the test team in order to carry out the test automation project. Therefore, additional head count should be budgeted by the senior executive of the organization.

#### EVALUATION AND SELECTION OF TEST

#### AUTOMATION TOOLS
A test automation tool is a software application that assists in the automation of test cases that would otherwise be run manually. Some tools are commercially available in the market, but for testing complex, imbedded, real-time systems, very few commercial test tools are available in the market. Therefore, most organizations build their own test automation frameworks using programming languages such as
C and Tcl. It is essential to combine both hardware and software for real-time testing

<!-- p.425 -->
- 12.11 EVALUATION AND SELECTION OF TEST AUTOMATION TOOLS tools. This is due to the fact that special kinds of interface cards are required to be connected to the SUT. The computing power of personal computers with network interface cards may not be good enough to send traffic to the SUT.
- Test professionals generally build their own test tools in high-technology fields, such as telecommunication equipment and application based on IP. Commercial third-party test tools are usually not available during the system testing phase. For example, there were no commercially available test tools during the testing of the 1xEv-DO system described in Chapter 8. The second author of this book developed in-house software tools to simulate access terminals using their own products. However, we advocate that testers should build their own test automation tools only if they have no alternative. Building and maintaining one's own test automation tool from scratch are time-consuming tasks and an expensive undertaking. The test tool evaluation criteria are formulated for the selection of the right kind of software tool. There may be no tool that fulfills all the criteria. Therefore, we should be a bit flexible during the evaluation of off-the-self automation tools available in the market. The broad criteria for evaluating test automation tools have been classified into the following eight categories as shown in Figure 12.3.
- 1. Test Development Criteria: An automation test tool should provide a high-level, preferably nonproprietary, easy-to-use test scripting language such as
Tcl. It should have the ability to interface and drive modules that can be easily written in, for example, C, Tcl, Perl, or Visual Basic. The tool must provide facility to directly access, read, modify, and control the internals of the automated test scripts. The input test data should be stored separately from the test script but easily cross-referenced to the corresponding test scripts, if necessary. The tool should have built-in templates of test scripts, test cases, tutorials, and demo application examples to show how to develop automated test cases. Finally, no changes should be made to the SUT in order to use the tool. The vendor's
- Test development
- Test maintenance
- Tool evaluation
- Test execution criteria
- Test results
- Test management
- GUI Testing capability
- Vendor
- Qualification
- Pricing
Figure 12.3
- Broad criteria of test automation tool evaluation.

<!-- p.426 -->
- SYSTEM TEST PLANNING AND AUTOMATION recommended environment should match the real test laboratory execution environment.
- 2. Test Maintenance Criteria: The tool should possess a rich set of features, such as version control capability on test cases, test data, and migration of test cases across different platforms. The tool must provide powerful, easy-to-use facilities to browse, navigate, modify, and reuse the test suites. The tool should have the ability to select a subset of test cases to form a group for a particular test run based on one or more distinguishing characteristics. A tool needs to have features to allow modification and replication of test cases, easy addition of new test cases, and import from another. The tool should have the capability to add multiple tags to a test case and modify those tags so that the test case can be easily selected in a subgroup of test cases sharing a common characteristic.
- 3. Test Execution Criteria: An automation tool should allow test cases to be executed individually, as a group, or in a predefined sequence. The user should have the ability to check the interim results during the execution of a group of tests and exercise other options for the remainder of the tests based on the interim results.
The user should have the option to pause and resume the execution of a test suite.
The tool should have the facility to execute the test suite over the Internet. The tool should allow simultaneous execution of several test suites that can be distributed across multiple machines for parallel execution. This substantially reduces the time needed for testing if multiple test machines are available. The test tool should have a capability for monitoring, measuring, and diagnosing performance characteristics of the SUT. Finally, the tool should have the capability to be integrated with other software tools which are either in use or expected to be used.
- 4. Test Results Criteria: The test tool must provide a flexible, comprehensive logging process during execution of the test suite, which may include detailed records of each test case, test results, time and date, and pertinent diagnostic data.
A tool should have the capability to cross-reference the test results back to the right versions of test cases. The test result log can be archived in an industry standard data format and the tool should have an effective way to access and browse the archived test results. The tool should provide query capability to extract test results, analyze the test status and trend, and produce graphical reports of the test results.
Finally, the tool should have the capability to collect and analyze response time and throughput as an aid to performance testing.
- 5. Test Management Criteria: A tool should have the ability to provide a test structure, or hierarchy, that allows test cases to be stored and retrieved in a manner that the test organization wants to organize. The tool should have the capability to allocate tests or groups of tests to specific test engineers and compare the work status with the plan through graphic display. A tool needs to have authorization features. For example, a test script developer may be authorized to create and update the test scripts, while the test executer can only access them in the run mode. The tool should have the capability to send out emails with the test results after completion of test suite execution.

<!-- p.427 -->
- 12.12 TEST SELECTION GUIDELINES FOR AUTOMATION
- 6. GUI Testing Capability Criteria: An automated GUI test tool should include a record/playback feature which allows the test engineers to create, modify, and run automated tests across many environments. These tools should have a capability to recognize and deal with all types of GUI objects, such as list boxes, radio buttons, icons, joysticks, hot keys, and bit-map images with changes in color shades and presentation fonts. The recording activity of the tool capturing the keystrokes entered by the test engineer can be represented as scripts in a high-level programming language and saved for future replay. The tools must allow test engineers to modify test scripts to create reusable test procedures to be played back on a new software image for comparison. The performance of a GUI test tool needs to be evaluated. One may consider the question: How fast can the tool record and playback a complex test scenario or a group of test scenarios?
- 7. Vendor Qualification Criteria: Many questions need to be asked about the vendor's financial stability, age of the vendor company, and its capability to support the tool. The vendor must be willing to fix problems that arise with the tool. A future roadmap must exist for the product. Finally, the maturity and market share of the product must be evaluated.
- 8. Pricing Criteria: Pricing is an important aspect of the product evaluation criteria. One can ask a number of questions: Is the price competitive? Is it within the estimated price range for an initial tool purchase? For a large number of licenses, a pricing discount can be negotiated with the vendor. Finally, the license must explicitly cap the maintenance cost of the test tool from year to year.
- Tool vendors may guarantee the functionality of the test tool; however, experience shows that often test automation tools do not work as expected within the particular test environment. Therefore, it is recommended to evaluate the test tool by using it before making the decision to purchase it. The test team leader needs to contact the tool vendor to request a demonstration. After a demonstration of the tool, if the test team believes that the tool holds potential, then the test team leader may ask for a temporary license of the tool for evaluation. At this point enough resources are allocated to evaluate the test tool. The evaluator should have a clear understanding of the tool requirements and should make a test evaluation plan based on the criteria outlined previously. The goal here is to ensure that the test tool performs as advertised by the vendor and that the tool is the best product for the requirement. Following the hands-on evaluation process, an evaluation report is prepared. The report documents the hands-on experience with the tool. This report should contain background information, a tool summary, technical findings, and a conclusion. This document is designed to address the management concerns because eventually it has to be approved by executive management.

#### TEST SELECTION GUIDELINES

#### FOR AUTOMATION
Test cases should be automated only if there is a clear economic benefit over manual execution. Some test cases are easy to automate while others are more cumbersome.

<!-- p.428 -->
- SYSTEM TEST PLANNING AND AUTOMATION
The general guideline shown in Figure 12.4 may be used in evaluating the suitability of test cases to be automated as follows:
- Less Volatile: A test case is stable and is unlikely to change over time. The test case should have been executed manually before. It is expected that the test steps and the pass–fail criteria are not likely to change any more.
- Repeatability: Test cases that are going to be executed several times should be automated. However, one-time test cases should not be considered for automation. Poorly designed test cases which tend to be difficult to reuse are not economical for automation.
- High Risk: High-risk test cases are those that are routinely rerun after every new software build. The objectives of these test cases are so important that one cannot afford to not reexecute them. In some cases the propensity of the test cases to break is very high. These test cases are likely to be fruitful in the long run and are the right candidates for automation.
- Easy to Automate: Test cases that are easy to automate using automation tools should be automated. Some features of the system are easier to test than other features, based on the characteristics of a particular tool. Custom objects with graphic and sound features are likely to be more expensive to automate.
- Manually Difficult: Test cases that are very hard to execute manually should be automated. Manual test executions are a big problem, for example, causing eye strain from having to look at too many screens for too long in a
- GUI test. It is strenuous to look at transient results in real-time applications.
- These nasty, unpleasant test cases are good candidates for automation.
- Boring and Time Consuming: Test cases that are repetitive in nature and need to be executed for longer periods of time should be automated. The tester's time should be utilized in the development of more creative and effective test cases.
- Less volatile
- Repeatability
- Guidelines
- High risk for test automation
- Easy to automate
- Manually dificult
- Boring and time consuming
Figure 12.4
- Test selection guideline for automation.

<!-- p.429 -->
- 12.13 CHARACTERISTICS OF AUTOMATED TEST CASES

#### CHARACTERISTICS OF AUTOMATED

#### TEST CASES
The largest component of test case automation is programming. Unless test cases are designed and coded properly, their execution and maintenance may not be effective.
The design characteristics of effective test cases were discussed in Chapter 11. A formal model of a standard test case schema was also provided in Chapter 11. In this section, we include some key points which are pertinent to the coding of test cases. The characteristics of good automated test cases are given in Figure 12.5 and explained in the following.
- 1. Simple: The test case should have a single objective. Multiobjective test cases are difficult to understand and design. There should not be more than 10–15 test steps per test case, excluding the setup and cleanup steps. Multipurpose test cases are likely to break or give misleading results. If the execution of a complex test leads to a system failure, it is difficult to isolate the cause of the failure.
- 2. Modular: Each test case should have a setup and cleanup phase before and after the execution test steps, respectively. The setup phase ensures that the initial conditions are met before the start of the test steps. Similarly, the cleanup phase puts the system back in the initial state, that is, the state prior to setup. Each test step should be small and precise. One input stimulus should be provided to the system at a time and the response verified (if applicable) with an interim verdict.
The test steps are building blocks from reusable libraries that are put together to form multistep test cases.
- 3. Robust and Reliable: A test case verdict (pass–fail) should be assigned in such a way that it should be unambiguous and understandable. Robust test cases can ignore trivial failures such as one-pixel mismatch in a graphical display. Care should be taken so that false test results are minimized. The test cases must have built-in mechanisms to detect and recover from errors. For example, a test case
- Simple
- Modular
- Characteristics
- Robust and reliable
- Reusable
- Maintainable
- Documented
- Independent and self-sufficient
Figure 12.5
- Characteristics of automated test cases.

<!-- p.430 -->
- SYSTEM TEST PLANNING AND AUTOMATION need not wait indefinitely if the SUT has crashed. Rather, it can wait for a while and terminate an indefinite wait by using a timer mechanism.
- 4. Reusable: The test steps are built to be configurable, that is, variables should not be hard coded. They can take values from a single configurable file.
Attention should be given while coding test steps to ensure that a single global variable is used, instead of multiple, decentralized, hard-coded variables. Test steps are made as independent of test environments as possible. The automated test cases are categorized into different groups so that subsets of test steps and test cases can be extracted to be reused for other platforms and/or configurations. Finally, in GUI automation hard-coded screen locations must be avoided.
- 5. Maintainable: Any changes to the SUT will have an impact on the automated test cases and may require necessary changes to be done to the affected test cases. Therefore, it is required to conduct an assessment of the test cases that need to be modified before an approval of the project to change the system. The test suite should be organized and categorized in such a way that the affected test cases are easily identified. If a particular test case is data driven, it is recommended that the input test data be stored separately from the test case and accessed by the test procedure as needed. The test cases must comply with coding standard formats. Finally, all the test cases should be controlled with a version control system.
- 6. Documented: The test cases and the test steps must be well documented.
Each test case gets a unique identifier, and the test purpose is clear and understandable. Creator name, date of creation, and the last time it was modified must be documented. There should be traceability to the features and requirements being checked by the test case. The situation under which the test case cannot be used is clearly described. The environment requirements are clearly stated with the source of input test data (if applicable). Finally, the result, that is, pass or fail, evaluation criteria are clearly described.
- 7. Independent and Self-Sufficient: Each test case is designed as a cohesive entity, and test cases should be largely independent of each other. Each test case consists of test steps which are naturally linked together. The predecessor and successor of a test step within a test case should be clearly understood. It is useful to keep the following three independence rules while automating test cases:
- Data value independent: The possible corruption of data associated with one test case should have no impact on other test cases.
- Failure independent: The failure of one test case should not cause a ripple of failures among a large number of subsequent test cases.
- Final state independent: The state in which the environment is left by a test case should have no impact on test cases to be executed later.
- We must take into consideration the characteristics outlined in this section during the development of test scripts. In addition, we must obey the syntax of the test case defined in the next section while implementing a test case.

<!-- p.431 -->
- 12.14 STRUCTURE OF AN AUTOMATED TEST CASE

#### STRUCTURE OF AN AUTOMATED TEST CASE
An automated test case mimics the actions of a human tester in terms of creating initial conditions to execute the test, entering the input data to drive the test, capturing the output, evaluating the result, and finally restoring the system back to its original state. The six major steps in an automated test case are shown in
Figure 12.6. Error handling routines are incorporated in each step to increase the maintainability and stability of test cases.
- Setup: The setup includes steps to check the hardware, network environment, software configuration, and that the SUT is running. In addition, all the parameters of the SUT that are specific to the test case are configured.
- Other variables pertinent to the test case are initialized.
- Drive the Test: The test is driven by providing input data to the SUT. It can be a single step or multiple steps. The input data should be generated in such a way that the SUT can read, understand, and respond.
- Capture the Response: The response from the SUT is captured and saved.
- Manipulation of the output data from the system may be required to extract the information that is relevant to the objective of the test case.
- Determine the Verdict: The actual outcome is compared with the expected outcome. Predetermined decision rules are applied to evaluate any dis- crepancies between the actual outcome against the expected outcome and decide whether the test result is a pass or a fail. If a fail verdict is assigned to the test case, additional diagnostic information is needed. One must be careful in designing the rules for assigning a passed/failed verdict to a test case. A failed test procedure does not necessarily indicate a problem with the SUT—the problem could be a false positive. Similarly, a passed test procedure does not necessarily indicate that there is no problem with the SUT—the problem could be due to a false negative. The problems of false negative and false positive can occur due to several reasons,
- Setup
- Drive the test
- Steps in an
- Capture the automated response test case
- Determine the verdict
- Log the verdict
- Cleanup
Figure 12.6
- Six major steps in automated test case.

<!-- p.432 -->
- SYSTEM TEST PLANNING AND AUTOMATION such as setup errors, test procedure errors, test script logic errors, or user errors [18].
- Log the Verdict: A detailed record of the results are written in a log file. If the test case failed, additional diagnostic information is needed, such as environment information at the time of failure, which may be useful in reproducing the problem later.
- Cleanup: A cleanup action includes steps to restore the SUT to its original state so that the next test case can be executed. The setup and cleanup steps within the test case need to be efficient in order to reduce the overhead of test execution.

#### TEST AUTOMATION INFRASTRUCTURE
A test automation infrastructure, or framework, consists of test tools, equipment, test scripts, procedures, and people needed to make test automation efficient and effective. The creation and maintenance of a test automation framework are key to the success of any test automation project within an organization. The implementation of an automation framework generally requires an automation test group, as discussed in Chapter 16. The six components of a test automation framework are shown in Figure 12.7. The idea behind an automation infrastructure is to ensure the following:
- Different test tools and equipment are coordinated to work together.
- The library of the existing test case scripts can be reused for different test projects, thus minimizing the duplication of development effort.
- Nobody creates test scripts in their own ways.
- Consistency is maintained across test scripts.
- The test suite automation process is coordinated such that it is available just in time for regression testing.
- People understand their responsibilities in automated testing.
- System to Be Tested: This is the first component of an automation infrastruc- ture. The subsystems of the system to be tested must be stable; otherwise test automation will not be cost effective. As an example, the 1xEV-DO system described in Chapter 8 consists of three subsystems, BTS, BSC, and EMS. All three subsystems must be stable and work together as a whole before the start of an automation test project.
- Test Platform: The test platform and facilities, that is, the network setup on which the system will be tested, must be in place to carry out the test automation project. For example, a procedure to download the image of the SUT, configuration management utilities, servers, clients, routers, switches, and hubs are necessary to set up the automation environment to execute the test scripts.

<!-- p.433 -->
- 12.15 TEST AUTOMATION INFRASTRUCTURE
- System to be tested
- Test
Administrator
- platform
- Components
- Test
- Tools library
- Automated testing practices
- Figure 12.7
- Components of automa- tion infrastructure.
- Test Case Library: It is useful to compile libraries of reusable test steps of basic utilities to be used as the building blocks of automated test scripts.
- Each utility typically performs a distinct task to assist the automation of test cases. Examples of such utilities are ssh (secure shell) from client to server, exit from client to server, response capture, information extraction, rules for verdicts, verdict logging, error logging, cleanup, and setup.
- Automated Testing Practices: The procedures describing how to automate test cases using test tools and test case libraries must be documented. A template of an automated test case is useful in order to have consistency across all the automated test cases developed by different engineers. A list of all the utilities and guidelines for using them will enable us to have better efficiency in test automation. In addition, the maintenance procedure for the library must be documented.
- Tools: Different types of tools are required for the development of test scripts.
- Examples of such tools are test automation tool, traffic generation tool, traffic monitoring tool, and support tool. The support tools include test fac- tory, requirement analysis, defect tracking, and configuration management tools. Integration of test automation and support tools, such as defect track- ing, is crucial for the automatic reporting of defects for failed test cases.
- Similarly, the test factory tool can generate automated test execution trends and result patterns.
- Administrator: The automation framework administrator (i) manages test case libraries, test platforms, and test tools; (ii) maintains the inventory of templates; (iii) provides tutorials; and (iv) helps test engineers in writing test scripts using the test case libraries. In addition, the administrator pro- vides tutorial assistance to the users of test tools and maintains a liaison with the tool vendors and the users.

<!-- p.434 -->
- SYSTEM TEST PLANNING AND AUTOMATION

#### SUMMARY
This chapter focused on the importance of a system test plan. We presented an outline of a system test plan which consists of introduction, feature description, assumptions, approach, test suite structure, test environment, execution strategy, test effort estimation, and scheduling and milestones. We discussed the processes to create such a plan.
- The chapter presented an effective process model for performing software system testing. The key idea in this process model is to raise the quality of a system from its initial low level to the final high level in a number of controlled steps called test cycles. We characterized a test cycle in terms of six parameters:
goals, assumptions, test execution, revert and extension criteria, action, and exit criteria. These parameters allow test managers to effectively control the progress of system testing so that the system moves one step closer to the final quality level. We explained an entry criterion that tells us when system testing should start. We presented new techniques for prioritization of test cases from test cycle to test cycle and selection of test cases for regression testing in the final test cycle.
Typical values of the parameters were given for three-cycle-based test projects.
- We discussed techniques, such as function points, to estimate the number of test cases for a test project with concrete examples. Guidelines to estimate the time required to create and execute system-level test cases were proposed. We presented ways of using a Gantt chart to create a system test schedule and milestones for the test project.
- Next, we outlined the benefits of test automation: (i) test engineer productivity, (ii) coverage of regression testing, (iii) reusability of test cases, (iv) consistency in testing, (v) test interval reduction, (vi) reduction of software maintenance cost, and (vii) increased test effectiveness. The following five prerequisites must be considered while assessing whether or not a test organization is ready for test automation:
- The system is stable and the functionalities are well defined.
- The test cases that need to be automated are well defined.
- The test tools and infrastructure are in place.
- The test automation professionals have prior successful experience with automation.
- Adequate budget was allocated for the procurement of software tools.
- We presented a process to evaluate and select third-party test tools available in the market. The test tool evaluation criteria are classified into eight categories: (i) test development, (ii) test maintenance, (iii) test execution, (iv) test results, (v) test management, (vi) GUI testing capability, (vii) vendor qualification and (viii) pricing. These criteria are formulated in order to select the right kind of software test tool. We advocated that test engineers should build their own test automation tools only if they have no alternative. Building and maintaining one's own test automation tool from scratch are time consuming and an expensive undertaking. There is no point in

<!-- p.435 -->
- LITERATURE REVIEW reinventing the wheel if off-the-shelf test tools satisfying the criteria are readily available.
- We provided general guidelines to be used in the selection of test cases that can be automated. The characteristics of automatable test cases are as follows: less volatile, repeatability, high risk, easy to automate, manually difficult to execute, and boring and time consuming. We discussed the characteristics of automated test cases: simple, modular, reusable, maintainable, documented, robustness, reliable, and independent and self-sufficient.
- Finally, we described the structure of an automated test case, which consists of setup, driving the test, capturing the response, determining the verdict, logging the verdict, and cleanup. We explained the need of a test automation infrastructure.
We provided six components of a test automation framework: (i) the system to be tested, (ii) the test platform, (iii) the test case library, (iv) the automated testing practices, (v) the tools, and (vi) the administrator.

#### LITERATURE REVIEW
A generic test plan template has been described in the IEEE standard 829-1983 (IEEE Standard for Software Test Documentation: IEEE/ANSI Standard). Other topics described in the standard are test design specifications, test case specifications, test procedure specifications, test item transmittal report, and test result reports.
The following are the sections of a test plan as defined in the standard:
- Test Plan Identifier: A unique identifier, useful if all the documents are stored in a database.
- Introduction: Overall description of the test project. This includes refer- ences to all the relevant documents.
- Items to be Tested: List of entities (function, module, systems, and sub- systems) to be tested. The list includes references to specifications and manuals.
- Features to be Tested: Identification of the features to be tested.
- Cross-reference them to the test design specifications.
- Features Not to be Tested: Which ones and why not.
- Approach: Description of the overall approach to testing. The standard also says that this section—and not the schedule section—is the place to identify constraints, including deadlines and availability of resources
- (human and equipment).
- Pass/Fail Criteria: A set of criteria to decide the test case has been passed or failed upon execution.
- Suspension and Resumption Criteria: List of anything that would cause testing to stop until it is fixed. What would have to be done to resume testing? What tests should be reexecuted at this point?

<!-- p.436 -->
- SYSTEM TEST PLANNING AND AUTOMATION
- Test Deliverables: List of all testing documents that will be written for this project.
- Testing Tasks: List of all tasks necessary to prepare and conduct testing.
- Show dependency between tasks, special skills needed to do them, who does each task, how much effort is involved, and when each will be done.
- Test Environment: Description of the hardware, software, testing tool, and lab facilities required to conduct the testing.
- Responsibilities: Name of the engineers (or groups) responsible for man- aging, designing, preparing, and executing the tests.
- Staffing and Training Needs: How many people are required? What train- ing they need?
- Scheduling: List of all the milestones with dates and when all the resources will be needed.
- Risks and Contingencies: What are the highest risk assumptions in the test plan? What can go sufficiently wrong to delay the schedule, and what can be done about it?
- Approvals: Who has to approve this plan? Provide space for their signatures.
- Cangussu et al. [2] have studied a general testing process by using a state-variable-based model. By mathematically quantifying the effects of parameter variations on the behavior of a system test process, the system test manager can estimate the impact of parameter variation on the test schedule.
- Several regression test selection techniques have been proposed by researchers to reduce software maintenance costs. The test selection techniques proposed for regression testing can be broadly classified into two categories based on the kinds of information they utilize to perform the task: specification based and code based. The following articles discuss the selection of regression tests utilizing information from specification and code.
- J. Bible, G. Rothermel, and D. S. Rosenblum "A Comparative Study of
- Coarse- and Fine-Grained Safe Regression Test-Selection Techniques,"
- ACM Transactions on Software Engineering and Methodology (TOSEM),
- Vol. 10, No. 2, 2001, pp. 149–183.
- D. Binkley, "Semantics Guided Regression Test Cost Reduction," IEEE
- Transactions on Software Engineering, Vol. 23, No. 8, August 1997, pp. 498–516.
- T. L. Graves, M. J. Harrold, J. M. Kim, A. Porter, and G. Rothermel, "An
- Empirical Study of Regression Test Selection Techniques," ACM Transac- tions on Software Engineering and Methodology (TOSEM), Vol. 10, No. 2,
- 2001, pp. 184–208.
- G. Rothermel, S. Elbaum, A. G. Malishevsky, P. Kallakuri, and X. Qui,
- "On Test Suite Composition and Cost-Effective Regression Testing," ACM
- Transactions on Software Engineering and Methodology (TOSEM), Vol.
- 13, No. 3, 2004, pp. 277–331.

<!-- p.437 -->
- REFERENCES
- G. Rothermel and M. J. Harrold, "Analyzing Regression Test Selection Tech- niques," IEEE Transactions on Software Engineering, Vol. 22, No. 8,
- August 1996, pp. 529–551.
- G. Rothermel and M. J. Harrold, "Empirical Studies of a Safe Regression
- Test Selection Technique," IEEE Transactions on Software Engineering,
- Vol. 24, No. 6, June 1998, pp. 401–419.
- In addition, several code-based techniques have been proposed by Rothermel, et al. [4] to prioritize regression tests by using information gathered from previous execution of test cases. Those techniques are fine grained in the sense that prioritization is done at the level of source code statements. Elbaum, et al. [5] have proposed 12 coarse-grained techniques for test prioritization at the function level for regression testing. They suggest that it may be desirable to change the priority of test cases from version to version. Test case prioritization and selection algorithms for regression testing with the goal of achieving modified condition/decision coverage have been studied by Jones and Harrold [6].
- Computer-aided software engineering (CASE) tools are continuously evolving. Tool evaluation processes continue to evolve as the tools continue to mature and the technology advances. The following two articles give managers and tool evaluators a reliable way to identify tools that best fit their needs:
- V. Mosley, "How to Assess Tools Efficiently and Quantitatively," IEEE Soft- ware, May 1992, pp. 29–32.
- R. M. Poston and M. P. Sexton, "Evaluating and Selecting Testing Tools,"
- IEEE Software, May 1992, pp. 33–42.
- A voluminous survey of test automation tools can be found in Appendix B of the book by Dustin, et al. [18]. The book also outlines a number of excellent test automation tools to improve a testing process.

#### REFERENCES
1. P. Tripathy and K. Naik. A Multi-Cycle Based Execution Strategy for Software System Testing,
- TR:2007-L086. NEC Laboratories America Electronic TR/TN Distribution, Princeton, NJ, June
- 2007, pp. 1–45.
2. J. W. Cangussu, R. A. Decarlo, and A. P. Mathur. Using Sensitivity Analysis to Validate a State
- Variable Model of the Software Test Process. IEEE Transactions on Software Engineering, June
- 2003, pp. 430–443.
3. N. E. Fenton and M. Neil. A Critique of Software Defect Prediction Models. IEEE Transactions
- on Software Engineering, September/October 1999, pp. 675–689.
4. G. Rothermel, R. H. Untch, C. Chu, and M. J. Harrold. Prioritizing Test Cases for Regression
- Testing. IEEE Transactions on Software Engineering, October 2001, pp. 929–948.
5. S. Elbaum, A. G. Malishevsky, and G. Rothermel. Test Case Prioritization: A Family of Empirical
- Studies. IEEE Transactions on Software Engineering, February 2002, pp. 159–182.
6. J.
- A.
- Jones and
- M.
- J.
- Harrold.
- Test-Suite
- Reduction and
- Prioritization for
- Modified
- Condition/Decision
- Coverage.
- IEEE Transactions on Software Engineering,
- March
- 2003, pp. 195–209.

<!-- p.438 -->
- SYSTEM TEST PLANNING AND AUTOMATION
7. A. Srivastava and J. Thiagarajan. Effectively Prioritizing Tests in Development Environment. Paper
- presented at the International Symposium on Software Testing and Analysis (ISSTA), Roma, Italy,
- ACM Press, New York, 2002, pp. 97–106.
8. G. M. Kapfhammer. Automatically and Transparently Distributing the Execution of Regression Test
- Suites. Paper presented at the 18th International Conference on Testing Computer Software, 2001, pp. 1–16.
9. B. Littlewood and D. Wright. Some Conservative Stopping Rules for the Operational Testing
- of Safety-Critical Software. IEEE Transactions on Software Engineering, November 1997, pp. 673–683.
10. S. H. Kan, J. Parrish, and D. Manlove. In-Process Metrics for Software Testing. IBM Systems
- Journal, January 2001, pp. 220–241.
11. T. Yamaura. How to Design Practical Test Cases. IEEE Software, November/December 1998,
- pp. 30–36.
12. Y. Chernak. Validating and Improving Test-Case Effectiveness. IEEE Software, January/February
- 2001, pp. 81–86.
13. E. Yourdon. When Good Enough Software Is Best. IEEE Software, May 1995, pp. 79–81.
14. A. J. Albrecht. Measuring Application Development Productivity. Paper presented at the Process
- Joint SHARE/GUIDE/IBM Application Development Symposium, October 1979, pp. 34–43.
15. A. J. Albrecht and J. E Gaffney. Software Functions Source Lines Code and Development Efforts
- Prediction: A Software Science Validation. IEEE Transactions on Software Engineering, November
- 1983, pp. 639–648.
16. C. Jones. Estimating Software Costs. McGraw-Hill, New York, 1998.
17. C. Jones. Applied Software Measurement. McGraw-Hill, New York, 1996.
18. E. Dustin, J. Rashka, and J. Paul. Automated Software Testing: Introduction, Management, and
- Performance. Addison-Wesley, Reading, MA, 1999.

**Exercises**
1. What is the purpose of having a system test plan ready before the start of
- system test cycles?
2. What are some essential items a tester should include in a system test plan?
3. What are the advantages and disadvantages of having separate unit, integration,
- and system test plans as opposed to an inclusive test plan containing all three in the same document?
4. Study the test plan proposed in the IEEE standard 829 standard described in
- the literature review section of this chapter. What are the essential items not addressed in this test plan?
5. Why are multiple test environments set up for the execution of system-level
- test cases? Why should these test environments not be shared for software development activities?
6. What are the parameters of the multicycle system test execution strategy? What
- is the idea behind the parameterized system test cycle?
7. Why must the entry criteria be satisfied before the start of the first system test
- cycle?
8. What are the objectives of the first, second, and the third system test cycles?
9. If the test case failure rate is high, why does it slow down the test execution
- rate?
10. Develop a system test plan for your current test project.

<!-- p.439 -->
- REFERENCES
11. What are the advantages and disadvantages of early test automation, that is,
- for the first release of a product?
12. What are the advantages and disadvantages of late test automation, that is,
- after the first release of the product?
13. Develop evaluation criteria for the selection of a defect tracking tool.
14. Evaluate the ClearQuest defect tracking system by getting a trial copy of the
- tool from IBM using the criteria developed for exercise 13.
15. What are the components of a test automation infrastructure? What is the role
- of a test automation framework administrator?
