# Spillner et al. — Software Testing Foundations (Certified Tester Study Guide) — Chương 8: Appendix

> Nguồn: `Software Testing Foundations A Study Guide for the Certified Tester Exam[5309302].PDF` — trang 240–305 (PDF 305 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.240 -->
- Test Plan According to IEEE Standard 829-1998

#### Test Plan According

#### A

#### to IEEE Standard 829-1998
This appendix describes the contents of a test plan according to IEEE
Standard 829-1998.1 It can be used as a guide to prepare a test plan.
Test Plan Identifier
Specify uniquely the name and version of the test plan. The identifier must make it possible to clearly and precisely refer to this document distinct from other project documents. A standard for document identification is often given by rules set by the project archive or by the organization's cen­ tral document management. Depending on the size of the project organi­ zation, the identifier may be more or less complicated. The minimum information to be used is the name of the test plan, its version, and its sta­ tus.
Introduction
The introduction should give a short summary of the project background.
- Its intent is to help those involved in the project (customer, manage­ ment, developer, and tester) to better understand the contents of the test plan.
- A list of documents used in developing this plan or referred to should be included in this chapter. This typically includes policies and standards, such as industry standards, company standards, project standards, cus­
- The latest version of the IEEE 829-2008 standard [IEEE 829-2008] differentiates between Master Test Plan and Level Test Plan. An existing test plan created according to IEEE 829-1998 can be converted to conform to an IEEE 829-2008 master test plan— for example, by using an appropriate table of cross-references. However, the 2011 syl­ labus still cites IEEE 829-1998 as relevant for the Certified Tester – Foundation Level examination.

<!-- p.241 -->
- A Test Plan According to IEEE Standard tomer standards, the project authorization (possibly the contract), project plan and other plans, and the specification.
- Test Objects or Items
- This section should contain a short overview of the parts and components of the product to be tested; a list of the test items including their version/ revision level; their transmittal media and their specification. In order to avoid misunderstandings, there should be a list of system parts not subject to testing.
- Features to Be Tested
- This section should identify all functions or characteristics of the system to be tested. The test specification should be referred to. This section should contain an assignment to test levels or test objects.
- Features Not to Be Tested
- In order to avoid misunderstanding and prevent unrealistic expectations, it should be described which aspects of the product shall not or cannot be tested. (This may be due to resource constraints or technical reasons).
- Because the test plan is prepared early in the project, this list will be incomplete.
- Hint
- Later it may be found that some components or features cannot be tested any­ way. The test manager should then issue warnings in the status reports.
- Test Approach or Strategy
- This section should describe the test objectives, if possible, based on a risk analysis. The analysis shows which risks are threatening if faults are not found due to lack of testing. From this it can be derived which tests must be executed and which are more or less important. This assures that the test is concentrated on important topics.
- Building on this, the test methods to be used are selected and described. It must be clearly visible if and why the chosen methods are able to achieve the test objectives, considering the identified risks and the available resources.

<!-- p.242 -->
- Test Plan According to IEEE Standard 829-1998
Acceptance Criteria (Test Item Pass/Fail Criteria)
After all tests for a test object have been executed, it must be determined, based on the test results, if the test object can be released2 and delivered.3
Acceptance criteria or test exit criteria are defined for this end.
- The criterion "defect free" is, in this context, not a very useful criterion because testing cannot prove that a product has no faults. Usually, criteria therefore include a combination of "number of tests executed," "number of faults found," and "severity of faults found."
- For example, at least 90% of the planned tests are executed correctly and no class 1 faults (crashes) have been found.
- Such acceptance criteria can vary between the test objects. The actual definition of the criteria should be made dependent on the risk analysis;
that is, for uncritical test objects, acceptance criteria can be weaker than for safety-critical test objects, for example. Thus, the test resources are concentrated on important system parts.
Suspension Criteria and Resumption Requirements
Aside from acceptance criteria, there is also a need for criteria to indicate a suspension or cancellation of the tests.
- It may be that a test object is in such bad shape that there is no chance it will be accepted, even after an enormous amount of testing. To avoid such wasteful testing, we need criteria that will lead to termination of use­ less testing early in the testing life cycle. The test object will then be returned to the developer without executing all tests.
- Analogous to this, criteria for resumption or continuation of the tests are needed. The responsible testers will typically execute an entry test (smoke test). Only after this is executed without trouble should the real test begin.
- Criteria should involve only measurements that can be measured regularly,
- Hint easily, and reliably—for example, because they are automatically collected by the test tools used. The test manager should then list and interpret this data in every test report.
- Release is a management decision that the tested product is seen as "ready."
- To deliver may also mean to send the test object to the next test level.

<!-- p.243 -->
- A Test Plan According to IEEE Standard
- Test Documentation and Deliverables
- In this section, we describe which data and results the test activities will deliver and in which form and to whom these results will be communi­ cated. This not only means the test results in a narrow sense (for example.
incident reports and test protocols), it also includes planning and prepara­ tion documents such as test plans, test specifications, schedules, docu­ ments describing the transmittal of test objects, and test summary reports.
- In a test plan, only formal documentation is mentioned. However, informal
- Hint communication should not be forgotten. Especially in projects that are already in trouble, or in very stressful phases (for example, the release week), an expe­ rienced test manager should try to directly communicate with the involved people more than he usually would. This is not to conceal bad news, but it should be used to assure that the right consequences are chosen after possible bad news.
- Testing Tasks
- This section contains a list of all tasks necessary for the planning and exe­ cution of the tests, including an assignment of responsibilities. The status of the tasks (open, in progress, delayed, done) must be followed up. This point in the test plan is part of the normal project planning and follow-up and should therefore be reported in the regular project or test status reports, which are referred to here.
- Test Infrastructure and Environmental Needs
- This section lists the elements of the test infrastructure that are necessary to execute the planned tests. This typically includes test platform(s), tester workplaces and their equipment, test tools, development environment
- (whatever is necessary for the testers), and other tools (email, Internet access, Office software packages, etc.).
- The test manager should consider the following aspects: Acquisition of the un­
- Hint available parts of a previously mentioned "wish list"; questions about budget, administration, and operation of the test infrastructure; the test objects; and tools. Often, this requires specialists, at least for some time. Specialists may need to be from other departments or from external providers.

<!-- p.244 -->
- Test Plan According to IEEE Standard 829-1998
Responsibilities and Authority
How is testing organized with respect to the project? Who has what authority, availability, etc.? Possibly the test personnel must be divided into different test groups or levels. Which people have which tasks?
- Responsibilities and authority may change during the course of the project.
- Hint
Therefore, the list of responsibilities should be presented as a table, maybe an appendix to the test plan.
Staffing and Training Needs
This section specifies the staffing needs for implementing the plan (roles, qualifications, capacity, and when they are needed, as well as planning vacations, etc.). This planning is not only for the test personnel, it should also include personnel for administrating the test infrastructure (see above), as well as developers and customers to be included in testing.
- Plans for training to provide necessary skills should be included.
Schedule
This section describes an overall schedule for the test activities, with the major milestones. The plan must be coordinated with the project plan and maintained there. Regular consultation between the project manager and the test manager must be implemented. The test manager should be informed about delays during development and must react by changing the detailed test plan. The project manager must react to test results and, if necessary, delay milestones because extra correction and testing cycles must be executed.
- The test manager must assure that the test and quality assurance activities are
- Hint included in the project plan. He or she must not be an independent "state in the state."
Risks and Contingencies
In the section about test approach, risks in the test object or its use are addressed. This section, however, addresses risks within the testing project itself (that is, risks when implementing the test plan, and risks resulting from not implementing wanted activities) because it was already clear

<!-- p.245 -->
- A Test Plan According to IEEE Standard when planning that there would be no resources for them in the concrete project.
- The minimum should be a list of risks to be monitored at certain points in time (for example, in connection with the regular test status reports) in order to find measures to minimize them.
- Approval
- This section contains a list of the persons or organizational units that will approve the test plan or need to be informed. Approval should be docu­ mented by signature. It should also be documented that parties have been informed after major changes, especially changes of strategy and/or per­ sonnel.
- Respective groups or organizational units are typically development group(s),
- Hint project management, project steering committee, software operators, software users, customers (clients) and naturally, the test group(s).
- Depending on the project situation, the intent of the approval described here may be different.
- The ideal situation is, "You approve that the mentioned resources will be financed and used in order to test this system as described here in a rea­ sonable way."
- The often-more-usual situation is, "Because of the lack of resources shown, tests can only be performed in an insufficient manner, testing the very most important parts. However, you approve this and accept that based on this, release decisions will be made, which may have a high risk."
- Glossary (not in IEEE829-1998, but lower case!)
- Testing has no tradition for using standardized terminology. Thus, the test plan should contain an explanation of the testing terms used in the project.
- There is a high danger that different people will have different interpreta­ tions of testing terms. For example, just ask several people involved in the project for the definition of the term load testing.

<!-- p.246 -->
- Test Plans According to IEEE Standard 829-2008

#### Test Plans According to IEEE Standard 829-2008
This appendix describes the contents of a test plan according to IEEE
Standard 829-2008. It can be used as a guide to prepare a test plan.
This version of the IEEE 829-2008 standard [IEEE 829-2008] differentiates between ➞Master Test Plan and ➞Level Test Plan. An existing test plan created according to IEEE 829-1998 can be converted to conform to an
IEEE 829-2008 master test plan and level test plans—for example, by using an appropriate table of cross-references. The 2015 syllabus will use IEEE
829-2008 as reference for the Certified Tester – Foundation Level exami­ nation.
The Master Test Plan
The objective of a master test plan is to describe the overall test approach in a project or an organization. It describes all the different test levels, test activities, and test tasks to be done and their relationship. Level test plans, on the other hand, describe what is to be done in one test level. The older
IEEE 829 standard had only one test plan, and it was not clear if it applied to a whole project or one level.
The template from the standard4

**1. Introduction**
1.1. Document identifier
1.2. Scope
1.3. References
1.4. System overview and key features
1.5. Test overview
1.5.1 Organization
1.5.2 Master test schedule
1.5.3 Integrity level schema
1.5.4 Resources summary
1.5.5 Responsibilities
1.5.6 Tools, techniques, methods, and metrics
- The standard's section 2.1. actually contains more details. In order to shorten it and ease the overview, only details for the development process are given here.

<!-- p.247 -->
- A Test Plan According to IEEE Standard

**2. Details of the Master Test Plan**
- 2.1. Test processes including definition of test levels
- 2.1.1 Process: Management
- 2.1.2 Process: Acquisition
- 2.1.3 Process: Supply
- 2.1.4 Process: Development
- 2.1.4.1 Activity: Concept
- 2.1.4.2 Activity: Requirements
- 2.1.4.3 Activity: Design
- 2.1.4.4 Activity: Implementation
- 2.1.4.5 Activity: Test
- 2.1.4.6 Activity: Installation/checkout
- 2.1.5 Process: Operation
- 2.1.6 Process: Maintenance
- 2.1.6.1 Activity: Maintenance test
- 2.2. Test documentation requirements
- 2.3. Test administration requirements
- 2.4. Test reporting requirements

**3. General**
- 3.1. Glossary
- 3.2. Document change procedures and history
- Master Test Plan Identifier
- Specify the name and version of the test plan. The identifier must make it possible to clearly and precisely refer to this document distinct from other project documents. The minimum information to be used is the name of the test plan, its version, and its status.
- 1. Introduction
- The introduction should give a short summary of the project background.
- Its intent is to help the readers of the plan (customer, management, developer, regulating authorities, and tester) to better understand the con­ tents of the test plan.
- The introduction should describe the entire test effort, including the test organization, the test schedule, and the integrity schema. A summary of required resources, tools and techniques might also be included in this section.

<!-- p.248 -->
- Test Plans According to IEEE Standard 829-2008
1.2 Scope
Describe the purpose, goals, and scope of the test effort.
- Identify the project(s) or product(s) for which the plan is written and the specific processes and products covered by the test effort. Describe what is included and excluded, as well as assumptions and limitations. It is important to define clearly the limits of the test effort to control expec­ tations.
1.3 References
Include here a list of all of the applicable reference documents. The refer­ ences are separated into "external" references that are imposed external to the project and "internal" references that are imposed from within the pro­ ject. This section may also be at the end of the document, for example in chapter 3.
- Referenced documents should include policies and standards, such as industry standards, company standards, project standards, customer standards, the project authorization (possibly the contract), project plan and other plans, and the specification.
1.4 System Overview and Key Features
This section should present the mission or business purpose of the system or software product under test as well as a short overview of the features, parts, and components of the product to be tested; a list of the test items including their version/revision level; their transmittal media and their specification. To avoid misunderstandings, there should also be a list of system parts not subject to testing, i.e., an overall summary of the "features not to be tested" chapter in the test plan according to the older standard.
1.5 Test overview
In this section, describe the test organization, the overall test schedule, and the integrity level scheme to be used to control testing, the major test resources, responsibilities, tools, techniques, and methods to be applied.
1.5.1 Organization
Describe the relationship of the test processes to other development and supporting processes. It may be beneficial to include an organization chart.
Describe how testing and other tasks shall communicate.

<!-- p.249 -->
- A Test Plan According to IEEE Standard
- 1.5.2 Master Test Schedule
- Outline an overall schedule for the test activities, with the major mile­ stones. The test plan must be coordinated with the project plan and main­ tained throughout the project. Regular consultation between the project manager and the test manager must be implemented. The test manager should be informed about delays during development and must react by changing the test plan. The project manager must react to test results and, if necessary, delay milestones because extra correction and testing cycles must be executed.
- To handle changes and iterations, describe the task iteration policy for the re-execution of test tasks and any dependencies.
- 1.5.3 Integrity Level Scheme
- Describe how integrity levels are identified and how they govern the test­ ing effort. The plan should document the assignment of integrity levels to individual documents and components as well as how integrity levels are used to control the testing tasks.
- 1.5.4 Summary of Necessary Resources
- Describe the needed test resources, including staffing, facilities, tools, and special procedural requirements like security, access rights, and documen­ tation control. Include a description of training needs.
- 1.5.5 Responsibilities and Authority
- How is testing organized with respect to the organization and the project?
- Who has what authority, availability, etc.? Possibly the test personnel must be divided into different test groups or levels. Which people have which tasks? Who shall provide support to testing?
- Responsibilities and authority may change during the course of the project.
- Hint
- Therefore, the list of responsibilities should be presented as a table, maybe an appendix to the test plan.
- 1.5.6 Tools, Techniques, Methods, and Metrics
- Describe documents, hardware and software, test tools, techniques, meth­ ods, and test environment necessary for the test process. Describe the tech­ niques to be used to identify and capture reusable testware (for regression

<!-- p.250 -->
- Test Plans According to IEEE Standard 829-2008 testing). Include information regarding acquisition, training, support, and qualification for each tool, technology, and method, at least for everything new to the organization.
- Document the metrics to be used by the test effort, and describe how these metrics will be collected, evaluated, and used to support the test objectives.
- More details about topics regarding specific test levels may be included in level test plans.
2. Details of the Master Test Plan
This section describes the test processes, test documentation require­ ments, and test reporting requirements for the entire test effort.
2.1 Test Processes, Including Definition of Test Levels
Identify test activities and tasks to be performed for each of the test pro­ cesses and document those test activities and tasks. Provide an overview of the test activities and tasks for all development life cycle processes. Identify the test levels, including any "special" tests like security, usability, perfor­ mance, stress, recovery, and regression testing.
- If the test processes are already defined by an organization's standards, a reference to those standards could be substituted for the contents of this section.
2.1.1 through 2.1.6 "Life cycle" Processes, i.e., Activities and Tasks
There may be up to six subsections here, for the life cycle processes Man­ agement, Acquisition, Supply, Development, Operation, and Maintenance.
Normally for a development project, there is only the subsection about development.
- This section contains a list of all activities and tasks necessary for the planning and execution of the tests, including an assignment of responsi­ bilities. The status of all these tasks (not started, in progress, delayed, done) must be followed up.
Address the following eight topics for each test activity5:
a) Test tasks: Identify the test tasks to be performed as well as the degree
- of intensity and rigor in performing and documenting the task.
- These eight topics are cited from IEEE 829-2008.

<!-- p.251 -->
- A Test Plan According to IEEE Standard b) Methods: Describe the methods and procedures for each test task, including tools. Define the criteria for evaluating the test task results.
c) Inputs: Identify the required inputs for the test task. Specify the source of each input. For any test activity and task, any of the inputs or outputs of the preceding activities and tasks may be used.
d) Outputs: Identify the required outputs from the test task. The outputs of the management of the test and of the test tasks will become inputs to subsequent processes and activities, as appropriate.
e) Schedule: Describe the schedule for the test tasks. Establish specific milestones for initiating and completing each task, for the receipt of each input, and for the delivery of each output.
f) Resources: Identify the resources for the performance of the test tasks.
- Specify resources by category (e.g., staffing, tools, equipment, facilities, travel budget, and training).
g) Risks (project risks) and Assumptions: Identify the risk(s) (e.g., schedule, resources, technical approach, or for going into production) and assumptions associated with the test tasks. Provide recommendations to eliminate, reduce, or mitigate risk(s). This section takes much of the information provided in the section "Risks and contingencies" of the old standard.
h) Roles and responsibilities: Identify for each test task the organizational elements that have the responsibilities for the execution of the task, and the nature of the roles they will play.
- 2.2 Test Documentation Requirements
- In this section, we describe which data and results the test activities will deliver and in which form and to whom these results will be communi­ cated. This not only means the test results in a narrow sense (for example, incident reports and test protocols), it also includes planning and prepara­ tion documents such as test plans, test specifications, schedules, docu­ ments describing the transmittal of test objects, and test summary reports.
- In a test plan, only formal documentation is mentioned. However, informal
- Hint communication should not be forgotten. Especially in projects that are already in trouble, or in very stressful phases (for example, the release week), an expe­ rienced test manager should try to directly communicate with the involved

<!-- p.252 -->
- Test Plans According to IEEE Standard 829-2008 people more than he usually would. This is not to conceal bad news, but it should be used to assure that the right consequences are chosen after possible bad news.
2.3 Test Administration Requirements
This section should describe how the test will be administered in practice, during its execution.
2.3.1 Anomaly (defect) Resolution and Reporting
Describe the method of reporting and resolving anomalies (incidents, failures). This section of the plan defines the criticality levels for defects.
Classification for software anomalies may be found in chapter 6 of this book. This section may also refer to a general standard way of defect handling in the organization.
2.3.2 Task Iteration Policy
Describe the criteria used to determine the extent to which a testing task is repeated after changes (e.g., re-reviewing, retesting, and regression test­ ing after problems have been repaired). These criteria may include assess­ ments of change extent and risk, integrity level, and effects on budget, schedule, and quality.
2.3.3 Deviation Policy
Describe the procedures and criteria used to deviate from the master test plan and level test plans. Identify the authorities responsible for approving deviations.
2.3.4 Control Procedures
Identify control procedures applied to the test activities. These procedures describe how the system and software products and test results will be con­ figured, protected, and stored.
- These procedures may describe quality assurance, configuration man­ agement, data management, or other activities if they are not addressed in other plans or activities. Describe any security measures necessary for the test effort.

<!-- p.253 -->
- A Test Plan According to IEEE Standard
- 2.3.5 Standards, Practices, and Conventions
- Identify or reference the standards, practices, and conventions that govern testing tasks, if they are not "matters of fact."
- 2.4 Test Reporting Requirements
- Specify the purpose, content, format, recipients, and timing of all test reports. Test reporting consists of Test Logs, Anomaly (failure, incident)
- Reports, Interim Test Status Report(s), Level Test Report(s), and the Mas­ ter (or final) Test Report. Test reporting may also include other reports as deemed necessary.
- 3. General
- This section includes general information and could as well be put into chapter 1 or at the title page or into a general place accessible for all people in the project.
- 3.1 Glossary
- Testing has no tradition for using standardized terminology. Thus, the test plan should contain an explanation of the testing terms used in the project.
- There is a high danger that different people will have different interpreta­ tions of testing terms. For example, just ask several people involved in the project for the definition of the term load testing.
- Thus: Provide an alphabetical list of terms and acronyms that may require definition for the users of the plan with their corresponding defi­ nitions. You may also refer to a project glossary.
- 3.2 Document Change Procedures and History
- The section should define the configuration management procedures to be followed for this document, if they are different from other documents.
- But at least the change list and history should be included.

<!-- p.254 -->
- Test Plans According to IEEE Standard 829-2008

#### The Level Test Plan
This is a test plan for only one test level, like acceptance test plan, system test plan, etc.

#### The template from the standard

**1. Introduction**
1.1. Document identifier
1.2. Scope
1.3. References
1.4. Level in the overall sequence
1.5. Test classes and overall test conditions

**2. Details for this level of test plan**
2.1 Test items and their identifiers
2.2 Test Traceability Matrix
2.3 Features to be tested
2.4 Features not to be tested
2.5 Approach
2.6 Item pass/fail criteria
2.7 Suspension criteria and resumption requirements
2.8 Test deliverables

**3. Test management**
3.1 Planned activities and tasks; test progression
3.2 Environment/infrastructure
3.3 Responsibilities and authority
3.4 Interfaces among the parties involved
3.5 Resources and their allocation
3.6 Training
3.7 Schedules, estimates, and costs
3.8 Risk(s) and contingency(s)

**4. General**
4.1 Quality assurance procedures
4.2 Metrics
4.3 Test coverage
4.4 Glossary
4.5 Document change procedures and history

<!-- p.255 -->
- A Test Plan According to IEEE Standard
- It can be seen that chapters 2 and 3 in a level test plan contain many of the points the old standard test plan contained. Guidance for these sections is given before in this Appendix, under the heading of the old standard (829-
- 1998). Section 3.4 is new in this standard. New are also sections 4.1 through 4.3. Sections 4.4 and 4.5 may be placed the same way as in the master test plan.

#### Guidance for section 3.4
- Describe the communication between the individuals and groups identi­ fied in section 3.5. This includes what needs to be communicated, how, and when. A figure that illustrates the flow of information and data may be included.

#### Guidance for sections 4.1 through 4.3
- 4.1 Quality assurance procedures
- Identify the means by which the quality of testing processes and products will be assured. Include or reference procedures for how problems in test­ ing will be tracked and resolved. A general Quality Assurance Plan or
- Standard Procedure may be referenced, if there exists one.
- 4.2 Metrics
- Identify the specific measures that will be collected, analyzed, and reported. The metrics specified here are those that only apply to this par­ ticular test level (the global metrics are described in Master Test Plan sec­ tion 1.5.6). This may be a reference to where metrics are documented in a
- Quality Assurance Plan or to a generally used measurement program.
- 4.3 Test coverage
- Specify the requirement(s) for test coverage. The type of coverage that is relevant varies by the level of test. See chapter 5 in this book for details. For example, unit test coverage is often expressed in terms of percentage of code tested (white box test coverage), and system test coverage can be a percentage of requirements tested (black box test coverage).

<!-- p.256 -->
- B Important Information about the Syllabus and the Certified Tester Exam

#### B

#### Important Information about the

#### Syllabus and the Certified Tester

#### Exam
The Certified Tester Foundation Level syllabus version 2011 forms the basis of this book. A few updates to the syllabus, which is due to be released in 2015, are noted in the book.
- The respective national boards may create and maintain additional national versions of the syllabus. These may contain minor deviations from the English original, such as, for example, references to local stand­ ards. The national boards coordinate and guarantee mutual compatibility of their curricula and exams. In this context, the responsible board is the
International Software Testing Qualifications Board [URL: ISTQB].
- The exams are based on the current version of the syllabus in its cor­ responding examination language at the time of examination. The exams are offered and executed by the respective national board or by the appointed certification body. Further information on the curricula and the exams can be found through [URL: ISTQB]. The ISTQB website provides links to the national boards.
- For didactic reasons, the subjects contained in this book may be addressed in a different order than presented in the syllabus. The size of the individual chapters does not indicate the relevance of their contents for the exam. Some subjects are covered in more detail in the book. Some passages, marked as excursions, go beyond the scope of the syllabus. In any case, the exams are based on the official syllabus.
- ISTQB will release a new version of the Foundation Level syllabus in
2015. Some changes that were obvious at the time this book was written are included and noted as such.

<!-- p.257 -->
- B Important Information about the Syllabus and the Certified Tester Exam
- The exercises and questions contained in this book should be regarded solely as practice material and examples. They are not represent­ ative of the official examination questions.
- They are presented only so the reader can get a better understanding of the material.
- Readers who use this book to prepare for the exam should also look at the ISTQB syllabus, official mock exams, exam rules, and the ISTQB glos­ sary. The examination is based only on the ISTQB documents; see [URL:
- ISTQB] as well as your national board website.

<!-- p.258 -->
- C Exercises

#### Exercises1

#### C
Exercises for chapter 2
- Define the terms failure, fault, and error.
- What is defect masking?
- Explain the difference between testing and debugging.
- Explain why each test is a kind of sampling.
- List the main characteristics of software quality according to ISO
- 9126. (To prepare for the examination after syllabus version 2015, refer to ISO 25010:2011.)
- Define the term reliability.
- Explain the phases of the fundamental test process.
- What is a test oracle?
- Why shouldn't a developer test her own programs?
Exercises for chapter 3
- Explain the different phases of the general V-model.
- Define the terms verification and validation.
- Explain why verification makes sense even when a careful valida­ tion is performed (and vice versa).
- Characterize typical test objects in component testing.
- Discuss the idea of "test-first."
- List the goals of the integration test.
- What integration strategies exist and how do they differ?
- Name the reasons for executing tests in a separate test infrastructure.
- These exercises are designed to help you make sure you have understood the terms and processes described in the book and that you can recognize and describe them.
- Answers to the questions can be found in the relevant chapters and are not listed sep­ arately. The questions listed here are not designed to directly prepare you for the ISTQB examination. To prepare for the ISTQB exam, please refer to the mock exam shown at
- [URL: ISTQB].

<!-- p.259 -->
- C Exercises
- Describe four typical forms of acceptance tests.
- Explain requirements-based testing.
- Define load test, performance test, and stress test, and describe the differences between them.
- How do retest and regression tests differ?
- Why are regression tests especially important in incremental devel­ opment?
- According to the general V-model, during which project phase should the test plan be defined?
- Exercises for chapter 4
- Describe the fundamental steps for executing a review.
- What different kinds of reviews exist?
- Which roles participate in a technical review?
- What makes reviews an efficient means for quality assurance?
- Explain the term static analysis.
- How are static analysis and reviews related?
- Static analysis cannot uncover all program faults. Why?
- What different kinds of data flow anomalies exist?
- Exercises for chapter 5
- What is a dynamic test?
- What is the purpose of a test harness?
- Describe the difference(s) between black box and white box test design techniques.
- Explain the equivalence class partition technique.
- What is a representative?
- Define the test completeness criterion for equivalence class coverage.
- Why is boundary value analysis a good supplement to equivalence class partitioning?
- List further black box techniques.
- Explain the term statement coverage.
- What is the difference between statement and branch testing?
- What is the purpose of instrumentation?

<!-- p.260 -->
- C Exercises
Exercises for chapter 6
- What basic models can be distinguished for division of responsibil­ ity for testing tasks between development and test?
- Discuss the benefits and drawbacks of independent testing.
- Which roles are necessary in testing and which qualifications are necessary to fill them?
- State the typical tasks of a test manager.
- Discuss why test cases are prioritized and mention criteria for pri­ oritizing.
- What are the purposes of test start and exit criteria? Name and describe examples of such criteria.
- Define the term test strategy.
- Discuss four typical approaches to determine a test strategy.
- Define the term risk and mention risk factors relevant for testing.
- What idea is driving risk-based testing?
- What different kinds of metrics can be distinguished for monitoring test progress?
- What information should be contained in a test status report?
- What data should be contained in an incident report?
- What is the difference between defect priority and defect severity?
- What is the purpose of an incident status model?
- What is the task of a change control board?
- From the point of view of testing, what are the requirements for configuration management?
- What different kinds of basic standards exist?
Exercises for chapter 7
- What main functions do test management tools offer?
- Why is it reasonable to couple requirements and test management tools and exchange data?
- What different types of test data generators exist?
- What type of test data generator can also generate expected output values? Why can't other types of test data generators do the same?
- What is a test driver?
- Explain the general way a capture/playback tool works.
- Describe the principle of data-driven testing.
- What steps should be taken when selecting a test tool?
- What steps should be taken when introducing a tool?

<!-- p.261 -->
- C Exercises

<!-- p.262 -->
- Glossary

#### Glossary
This glossary contains terms from the area of software testing as well as addi­ tional software engineering terms related to software testing. The terms are marked with an arrow at their first place of occurrence in the book. The terms not listed in the ISTQB glossary are underlined in this glossary.
- The definitions of most of the following terms are taken from the "Stand­ ard Glossary of Terms used in Software Testing" Version 2.2 (2013), pro­ duced by the Glossary Working Party of the International Software Testing
Qualifications Board (ISTQB). You can find the current version of the glos­ sary here: [URL: ISTQB]. The ISTQB glossary refers to further sources of definitions.
acceptance test(ing)
Formal testing with respect to user needs, requirements, and business pro­ cesses conducted to determine whether or not a system satisfies the accept­ ance criteria and to enable the user, customers, or other authorized entity to determine whether or not to accept the system.
This test may be
1. A test from the user viewpoint
2. A partial set of an existing test, which must be passed, and an entry
- criterion (start criterion) for the test object to be accepted into a test level actual result
The behavior produced/observed when a component or system is tested.
alpha testing
Simulated or actual operational testing by potential customers/users or an independent test team at the developer's site but outside of the develop­ ment organization. Alpha testing is used for off-the-shelf software as a form of internal acceptance testing.

<!-- p.263 -->
- Glossary analytical quality assurance
- Diagnostic based measures (for example, testing) to measure or evaluate the quality of a product.
anomaly
- Any condition that deviates from expectations based on requirements specifications, design documents, user documents, standards, etc. or from someone's perception or experience. Anomalies may be found during, but not limited to, reviewing, testing, analysis, compilation, or use of software products or applicable documentation. [IEEE 1044] Also called bug, defect, deviation, error, fault, failure, incident, problem.
atomic (partial) condition
- Boolean expression containing no Boolean operators (AND, OR, NOT, etc.), maximally containing relational operators like < or >.
audit
- An independent evaluation of software products or processes to ascertain compliance to standards, guidelines, specifications, and/or procedures based on objective criteria, including documents that specify the following:
- The form or content of the products to be produced
- The process by which the products shall be produced
- How compliance to standards or guidelines shall be measured back-to-back testing
- Testing in which two or more variants of a component or system are exe­ cuted with the same inputs, and then the outputs are compared and ana­ lyzed in case of discrepancy.
bespoke software
- See special software. beta testing
- Operational testing by representative users/customers in the production environment of the user/customer. With a beta test, a kind of external acceptance test is executed in order to get feedback from the market and in order to create an interest with potential customers. It is done before the final release. Beta test is often used when the number of potential produc­ tion environments is large.

<!-- p.264 -->
- Glossary black box test design techniques
Repeatable procedure to derive and/or select test cases based on an analysis of the specification, either functional or nonfunctional, of a component or system without reference to its internal structure.
blocked test case
A test case that cannot be executed because the preconditions for its exe­ cution cannot be fulfilled.
boundary value analysis
Failure-oriented black box test design technique in which test cases are designed based on boundary values (at boundaries or right inside and out­ side of the boundaries of the equivalence classes).
branch
The expression branch is used as follows:
- When a component uses a conditional change of the control flow from one statement to another one (for example, in an IF statement).
- When a component uses a nonconditional change of the control flow from one statement to another one, with the exception of the next statement (for example, using GOTO statements).
- When the change of control flow is through more than one entry point of a component. An entry point is either the first statement of a compo­ nent or any statement that can be directly reached from the outside of the component.
A branch corresponds to a directed connection (arrow) in the control flow graph.
branch coverage
The percentage of branches or decisions of a test object that have been exe­ cuted by a test suite.
branch testing
A control-flow-based white box test design technique that requires execut­ ing all branches of the control flow graph (or every outcome of every deci­ sion) in the test object.
bug
- See defect.

<!-- p.265 -->
- Glossary business-process-based testing
- An approach to testing in which test cases are designed based on descrip­ tions and/or knowledge of business processes.
capture/playback tool, capture-and-replay tool
- A tool for supporting test execution. User inputs are recorded during man­ ual testing in order to generate automated test scripts that are executable and repeatable. These tools are often used to support automated regression testing.
cause-effect graphing
- A function-oriented black box test design technique in which test cases are designed from cause-effect graphs, a graphical form of the specification.
- The graph contains inputs and/or stimuli (causes) with their associated outputs (effects), which can be used to design test cases.
change
- Rewrite or new development of a released development product (docu­ ment, source code).
change order
- Order or permission to perform a change of a development product. change request
- Written request or proposal to perform a specific change for a devel­ opment product or to allow it to be implemented.
- A request to change some software artifact due to a change in require­ ments.
class test
- Test of one or several classes of an object-oriented system.
- See also component testing. code-based testing
- See structural test and white box test design technique. commercial off-the-shelf (COTS) software
- A software product that is developed for a larger market or the general market (i.e., for a large number of customers) and that is delivered to many customers in identical form. Also called standard software.
comparator
- A tool to perform automated comparison of actual results with expected results.

<!-- p.266 -->
- Glossary complete testing
- See exhaustive testing.
component
- A minimal software item that has its own specification or that can be tested in isolation.
- A software unit that fulfills the implementation standards of a compo­ nent model (EJB, CORBA, .NET).
component integration test(ing)
- See integration test(ing).
component test(ing)
The testing of individual software components.
concrete (physical or low level) test case
A test case with concrete values for the input data and expected results.
- See also logical test case.
condition test(ing)
Control-flow-based white box test design technique in which every (par­ tial) condition of a decision must be executed both TRUE and FALSE.
condition determination testing
A white box test design technique in which test cases are designed to exe­ cute single-condition outcomes that independently affect a decision out­ come.
configuration
- The composition of a component or system as defined by the number, nature, and interconnections of its constituent parts.
- State of the environment of a test object, which must be fulfilled as a precondition for executing the test cases.
configuration item
Software object or test environment that is under configuration manage­ ment.
configuration management
Activities for managing the configurations.
constructive quality assurance
The use of methods, tools, and guidelines that contribute to making sure the following conditions are met:

<!-- p.267 -->
- Glossary
- The product to be produced and/or the production process have cer­ tain attributes from before.
- Errors and mistakes are minimized or prevented. control flow
- An abstract representation of all possible sequences of events (paths) dur­ ing execution of a component or system. Often represented in graphical form, see control flow graph.
control flow anomaly
- Statically detectable anomaly in execution of a test object (for example, statements that aren't reachable).
control-flow-based test
- Dynamic test, whose test cases are derived using the control flow of the test object and whose test coverage is determined against the control flow.
control flow graph
- A graphical representation of all possible sequences of events (paths) in the execution through a component or system.
- A formal definition: A directed graph G = (N, E, nstart, nfinal). N is the finite set of nodes. E is the set of directed branches. nstart is the start node. nfinal is the end node. Control flow graphs are used to show the control flow of components.
coverage
- Criterion for the intensity of a test (expressed as a percentage), differing according to test method. Coverage can usually be found by using tools.
cyclomatic number
- Metric for complexity of a control flow graph. It shows the number of lin­ early independent paths through the control flow graph or a component represented by the graph.
data quality
- The degree to which data in an IT system is complete, up-to-date, consist­ ent, and (syntactically and semantically) correct.
data flow analysis
- A form of static analysis that is based on the definition and usage of vari­ ables and shows wrong access sequences for the variable of the test object.
data flow anomaly
- Unintended or unexpected sequence of operations on a variable.

<!-- p.268 -->
- Glossary data flow coverage
The percentage of definition-use pairs that have been executed by a test suite.
data flow test techniques
White box test design techniques in which test cases are designed using data flow analysis and where test completeness is assessed using the achieved data flow coverage.
data security (security)
Degree to which a product or system protects information and data so that persons or other products or systems have the degree of data access appro­ priate to their types and levels of authorization [ISO 25010].
- From [ISO 9126]: The capability of the software product to protect programs and data from unauthorized access, whether this is done volun­ tarily or involuntarily.
dead code
- See unreachable code.
debugger
A tool used by programmers to reproduce failures, investigate the state of programs, and find the corresponding defect. Debuggers enable program­ mers to execute programs step-by-step, to stop a program at any program statement, and to set and display program variables.
debugging
The process of finding, analyzing, and removing the causes of failures in software.
decision coverage
The percentage of decision outcomes that have been exercised by a test suite. 100% decision coverage implies both 100% branch coverage and
100% statement coverage.
- See also branch coverage.
decision table
A table showing rules that consist of combinations of inputs and/or stimuli (causes) with their associated outputs and/or actions (effects). These tables can be used to design test cases.
decision test(ing)
Control-flow-based white box test design technique requiring that each decision outcome (TRUE and FALSE) is used at least once for the test

<!-- p.269 -->
- Glossary object. (An IF statement has two outcomes; a CASE or SWITCH statement has as many outcomes as there are given.)
defect
- A flaw in a component or system that can cause it to fail to perform its required function, such as, for example, an incorrect statement or data def­ inition. A defect, if encountered during execution, may cause a failure of the component or system.
defect database
- List of all known defects in the system, a component, and their associ­ ated documents as well as their states.
- A current and complete list with information about known failures.
- Defect Detection Percentage (DDP)
- The number of defects found at test time or in a test level divided by the number found altogether in that period plus the number found until a future defined time point in time (for example, six months after release).
defect management
- The process of recognizing, investigating, taking action, and disposing of detected defects. It involves recording defects, classifying them, and iden­ tifying their impact.
defect masking
- An occurrence in which one defect prevents the detection of another. development model
- See software development model. developer test
- A test that is under the (sole) responsibility of the developer of the test object (or the development team). Often seen as equal to component test.
driver
- A program or tool that makes it possible to execute a test object, to feed it with test input data, and to receive test output data and reactions.
dummy
- A special program, normally restricted in its functionality, to replace the real program during testing.
dynamic analysis
- The process of evaluating the behavior (e.g., memory performance, CPU usage) of a system or component during execution.

<!-- p.270 -->
- Glossary dynamic tests
Tests that are executing code. Tests in a narrow sense, i.e., how the general public understands testing. The opposite are static tests. Static and dynamic tests taken together form the whole topic of testing.
efficiency
A set of software characteristics (for example, execution speed, response time) relating to performance of the software and use of resources (for example, memory) under stated conditions (normally increasing load).
equivalence class
- See equivalence partition.
equivalence partition
A portion of an input or output domain for which the behavior of a com­ ponent or system is assumed to be the same; judgment being based on the specification.
equivalence class partitioning
Partitioning input or output domains of a program into a limited set of classes, where the elements of a class show equivalent functional behavior.
- From the ISTQB glossary: A black box test design technique in which test cases are designed to execute representatives from equivalence parti­ tions. In principle, test cases are designed to cover each partition at least once.
error
A human action that produces an incorrect result. Also a general, infor­ mally used term for terms like mistake, fault, defect, bug, failure.
error guessing
A test design technique where the experience of the tester is used to anti­ cipate what defects might be present in the component or system under test as a result of errors made and to design tests specifically to expose them.
exception handling
Behavior of a component or system in response to wrong input, from either a human user or another component or system, or due to an internal failure.
exhaustive testing
A test approach in which the test suite comprises all combinations of input values and preconditions. Usually this is not practically achievable.

<!-- p.271 -->
- Glossary exit criteria
- The set of generic and specific conditions, agreed upon with the stakehold­ ers, for permitting a process to be officially completed. The purpose of exit criteria is to prevent a task from being considered completed when there are still outstanding parts of the task that have not been finished. Achiev­ ing a certain degree of test coverage for a white box test is an example of an exit criterion.
expected result
- The predicted or expected output or behavior of a system or its compo­ nents, as defined by the specification or another source (for every test case).
exploratory testing
- An informal test design technique where the tester actively controls the design of the tests as those tests are performed. The tester uses the infor­ mation gained while testing to design new and better tests.
- Extreme Programming
- A lightweight agile software engineering methodology used whereby a core practice is test-first programming.
failure
- Deviation of the component or system from its expected delivery, ser­ vice, or result. (For a test result, the observed result and the expected
- [specified or predicted] result do not match.)
- Result of a fault that, during test execution, shows an externally ob­ servable wrong result.
- Behavior of a test object that does not conform to a specified function­ ality that should be suitable for its use.
failure class / failure classification / failure taxonomy
- Classification of the found failures by their severity from a user point of view (for example, the degree of impairment of product use).
failure priority
- Determination of how urgent it is to correct the cause of a failure by taking into account failure severity, necessary correction work, and the effects on the whole development and test process.
fault
- An alternative term for defect.

<!-- p.272 -->
- Glossary fault masking
A fault in the test object is compensated by one or more faults in other parts of the test object in such a way that it does not cause a failure. (Note:
Such faults may then cause failures after other faults have been corrected.)
fault revealing test case
A test case that, when executed, leads to a different result than the specified or expected one.
fault tolerance
- The capability of the software product or a component to maintain a spec­ ified level of performance in case of wrong inputs (see also robustness).
- The capability of the software product or a component to maintain a specified level of performance in case of software faults (defects) or of infringement of its specified interface.
field test(ing)
Test of a preliminary version of a software product by (representatively)
chosen customers with the goal of finding influences from incompletely known or specified production environments. Also a test to check market acceptance.
- See also beta testing.
finite state machine
A computation model consisting of a limited number of states and state transitions, usually with corresponding actions. Also called state machine.
functional requirement
A requirement that specifies a function that a component or system must perform.
- See also functionality.
functional testing
- Checking functional requirements.
- Dynamic test for which the test cases are developed based on an anal­ ysis of the functional specification of the test object. The completeness of this test (its coverage) is assessed using the functional specification.
functionality
The capability of the software product to provide functions that meet stated and implied needs when the software is used under specified condi­ tions. Functionality describes WHAT the system must do. Implementation of functionality is the precondition for the system to be usable at all. Func­

<!-- p.273 -->
- Glossary tionality includes the following characteristics: suitability, correctness, interoperability, compliance, and security [ISO 9126].
- GUI
- Graphical user interface. incident database
- A collection of information about incidents, usually implemented as a database. An incident database shall make it possible to follow up incidents and extract data about them.
informal review
- A review not based on a formal (documented) procedure. inspection
- A type of review that relies on visual examination of documents to detect defects—for example, violations of development standards and noncon­ formance to higher-level documentation. Inspection is the most formal review technique and therefore always based on a documented procedure.
instruction
- See statement. instrumentation
- The insertion of additional logging or counting code into the source code of a test object (by a tool) in order to collect information about program behavior during execution (e.g., for measuring code coverage).
integration
- The process of combining components or systems into larger assemblies. integration test(ing)
- Testing performed to expose defects in the interfaces and in the interac­ tions between integrated components.
level test plan
- A plan for a specified level of testing. It identifies the items being tested, the features to be tested, the testing tasks to be performed, the personnel responsible for each task, and the associated risk(s). In the title of the plan, the word level is replaced by the organization's name for the particular level being documented by the plan (e.g., Component Test Plan, Component
- Integration Test Plan, System Test Plan, and Acceptance Test Plan).

<!-- p.274 -->
- Glossary load test(ing)
Measuring the behavior of a system as the load increases (e.g., increase in the number of parallel users and/or number of transactions) in order to determine what load can be handled by the component or system. (Load testing is a kind of performance testing.)
logical test case
A test case without concrete values for the input data and expected results.
Usually, value ranges (equivalence classes) are given.
maintainability
The ease with which a software product can be modified to correct defects, modified to meet new requirements, modified to make future mainte­ nance easier, or adapted to a changed environment.
maintenance / maintenance process
Modification of a software product after delivery to correct defects, to improve performance or other attributes, or to adapt the product to a modified environment.
management review
- A review evaluating project plans and development processes.
- A systematic evaluation of software acquisition, supply, development, operation, or maintenance process performed by or on behalf of man­ agement that monitors progress, determines the status of plans and schedules, confirms requirements and their system allocation, or eval­ uates the effectiveness of management approaches to achieve fitness for purpose.
master test plan
A detailed description of test objectives to be achieved and the means and schedule for achieving them, organized to coordinate testing activities for some test object or set of test objects. A master test plan may comprise all testing activities on the project; further detail of particular test activities could be defined in one or more test subprocess plans (for example, a sys­ tem test plan or a performance test plan or level test plans).
metric
- A value from measuring a certain program or component attribute.
- Finding metrics is a task for static analysis.
- A measurement scale and the method used for measurement.

<!-- p.275 -->
- Glossary milestone
- This marks a point in time in a project or process at which a defined result should be ready.
mistake
- See error. mock-up, mock, mock object
- A program in the test environment that takes the place of a stub or dummy but contains more functionality. This makes it possible to trigger desired results or behavior.
moderator
- The leader and main person responsible for an inspection or a review meeting.
module testing
- Test of a single module of a modular software system.
- See component testing. monitor
- A software tool or hardware device that runs concurrently with the component or system under test and supervises, records, analyzes, and/or verifies its behavior.
multiple-condition testing
- Control-flow-based white box test design technique in which test cases are designed to execute all combinations of single-condition outcomes (true and false) within one decision statement.
negative test(ing)
- Usually a functional test case with inputs that are not allowed (follow­ ing the specification). The test object should react in a robust way, such as, for example, rejecting the values and executing appropriate exception handling.
- Testing aimed at showing that a component or system does not work, such as, for example, a test with wrong input values. Negative testing is related to the testers' attitude rather than a specific test approach or test design technique.
nonfunctional requirement
- A requirement that does not directly relate to functionality but to how well or with which quality the system fulfills its function. Its implementation has a great influence on how satisfied the customer or user is with the sys­

<!-- p.276 -->
- Glossary tem. The attributes from [ISO 9126] are reliability, efficiency, usability, maintainability, and portability.
- The attributes from [ISO 25010] are performance efficiency, compati­ bility, usability, reliability, security, maintainability, and portability.
nonfunctional testing
Testing the nonfunctional requirements.
nonfunctional tests
Tests for the nonfunctional requirements.
patch
- A modification made directly to an object code without modifying the source code or reassembling or recompiling the source program.
- A modification made to a source program as a last-minute fix or as an afterthought.
- Any modification to a source or object program.
- To perform a modification such as described in the preceding three definitions.
- Unplanned release of a software product with corrected files in order to, possibly in a preliminary way, correct special (often blocking)
faults.
path
- A path in the program code: A sequence of events (e.g., executable statements) of a component or system from an entry point to an exit point.
- A path in the control flow graph: An alternating sequence of nodes and branches in a control flow graph. A complete path starts with the node "nstart" and ends with the node "nfinal" of the control flow graph. Executable and not executable paths can be distinguished.
path testing, path coverage
Control-flow-based white-box test design technique that requires execut­ ing all different complete paths of a test object. In practice, this is usually not feasible due to the large number of paths.
performance
The degree to which a system or component accomplishes its designated functions within given constraints regarding processing time and through­ put rate. In [ISO 25010] called performance efficiency.

<!-- p.277 -->
- Glossary performance testing
- The process of testing to determine the performance of a software product for certain use cases, usually dependent on increasing load.
- Point of Control (PoC)
- Interface used to send test data to the test object.
- Point of Observation (PoO)
- Interface used to observe and log the reactions and outputs of the test object.
postconditions
- Environmental and state conditions that must be fulfilled after the execu­ tion of a test or test procedure.
precondition
- Environmental and state conditions that must be fulfilled before the com­ ponent or system can be executed with a particular test or test procedure.
preventive software quality assurance
- Use of methods, tools, and procedures that contribute to designing quality into the product. As a result of their application, the product should then have certain desired characteristics, and faults are prevented or their effects minimized.
- Note: Preventive (constructive) software quality assurance is often used in early stages of software development. Many defects can be avoided when the software is developed in a thorough and systematic manner.
problem
- See defect. problem database
- A list of known failures or defects/faults in a system or component and their state of repair.
- A database that contains current and complete information about all identified defects.
process model
- See software development model. production environment
- The hardware and software products, as well as other software with its data content (including operating systems, database management systems and other applications), that are in use at a certain user site.

<!-- p.278 -->
- Glossary
- This environment is the place where the test object will be operated or used.
quality
- The totality of characteristics and their values relating to a product or service. They relate to the product's ability to fulfill specified or im­ plied needs.
- The degree to which a component, system, or process meets user/cus­ tomer needs and expectations.
- The degree to which a set of inherent characteristics fulfills require­ ments.
quality assurance
All activities within quality management focused on providing confidence that quality requirements are fulfilled.
quality attribute
- A characteristic of a software product used to judge or describe its quality. A software quality attribute can also be refined through sev­ eral steps into partial attributes.
- Ability or characteristic which influences the quality of a unit.
quality characteristic
- See quality attribute.
random testing
A black box test design technique where test cases are selected, possibly using a pseudo-random generation algorithm, to match an operational profile in the production environment. Note: This technique can, among others, be used for testing nonfunctional attributes such as reliability and performance.
regression testing
Testing a previously tested program or a partial functionality following modification to show that defects have not been introduced or uncovered in unchanged areas of the software as a result of the changes made. It is performed when the software or its environment is changed.
release
A particular version of a configuration item that is made available for a specific purpose, such as, for example, a test release or a production release.

<!-- p.279 -->
- Glossary reliability
- A set of characteristics relating to the ability of the software product to per­ form its required functions under stated conditions for a specified period of time or for a specified number of operations.
requirement
- A condition or capability needed by a user to solve a problem or achieve an objective that must be met or possessed by a system or system compo­ nent to satisfy a contract, standard, specification, or other formally imposed document.
requirements-based testing
- An approach to testing in which test cases are designed based on test objec­ tives and test conditions derived from requirements, such as, for example, tests that exercise specific functions or probe nonfunctional attributes such as reliability or usability.
requirements definition
- Written documentation of the requirements for a product or partial product to be developed. Typically, the specification contains func­ tional requirements, performance requirements, interface descrip­ tions, design requirements, and development standards.
- Phase in the general V-model in which the requirements for the sys­ tem to be developed are collected, specified, and agreed upon.
retesting
- Testing that executes test cases that failed the last time they were run in order to verify the success of correcting faults.
review
- Measuring, analyzing, checking of one or several characteristics of a unit (the review object), and comparing with defined requirements in order to decide if conformance for every characteristic has been achieved.
- Abstract term for all analytical quality assurance measures independ­ ent of method and object.
- An evaluation of a product or project status to ascertain discrepancies of the planned work results from planned results and to recommend improvements. Reviews include management review, informal review, technical review, inspection, and walkthrough.

<!-- p.280 -->
- Glossary reviewable (testable)
A work product or document is reviewable or testable if the work is com­ plete enough to enable a review or test of it.
risk
A factor that could result in future negative consequences; usually expressed as impact and likelihood.
risk-based testing
An approach to testing to reduce the level of product risks and inform stakeholders of their status, starting in the initial stages of a project. It involves the identification of product risks and the use of risk levels to guide the test process.
robustness
The degree to which a component or system can function correctly in the presence of invalid inputs or stressful or extreme environmental condi­ tions.
robustness test(ing)
- See negative testing.
role
Description of specific skills, qualifications and work profiles in software development. These should be filled by the persons (responsible for these roles) in the project.
safety-critical system
A system whose failure or malfunction may result in death or serious injury to people, loss or severe damage to equipment, or environmental harm.
security test
Testing to determine the access or data security of the software product.
Also testing for security deficiencies.
severity
The degree of impact that a defect has on the development or operation of a component or system.
simulator
- A tool with which the real or production environment is modeled.
- A system that displays chosen patterns of behavior of a physical or ab­ stract system.

<!-- p.281 -->
- Glossary smoke test
- Usually an automated test (a subset of all defined or planned test cases) that covers the main functionality of a component or system in order to ascertain that the most crucial functions of a program work but not bothering with finer details.
- A smoke test is often implemented without comparing the actual and the expected output. Instead, a smoke test tries to produce openly vis­ ible wrong results or crashes of the test object. It is mainly used to test robustness.
software development model/software development process
- Model or process that describes a defined organizational framework of software development. It defines which activities shall be executed by which roles in which order, which results will be produced, and how the results are checked by quality assurance.
software item
- Identifiable (partial) result of the software development process (for exam­ ple, a source code file, document, etc.).
software quality
- The totality of functionality and features of a software product that bear on its ability to satisfy stated or implied needs.
specification
- A document that specifies, ideally in a complete, precise, concrete and ver­ ifiable form, the requirements or other characteristics of a component or system. It serves the developers as a basis for programming, and it serves the testers as a basis for developing test cases with black box test design methods. (Often, a specification includes procedures for determining whether these requirements have been satisfied.)
special software
- Software developed for one or a group of customers. The opposite is stand­ ard or commercial off-the-shelf (COTS) software. The British term is bespoke software.
state diagram
- A diagram or model that describes the states that a component or system can assume and that shows the events or circumstances that cause and/or result from a change from one state to another.

<!-- p.282 -->
- Glossary state transition testing
A black box test design technique in which test cases are designed to exe­ cute valid and invalid state transitions of the test object from the different states. The completeness (coverage) of such a test is judged by looking at the states and state transitions.
statement
A syntactically defined entity in a programming language. It is typically the smallest indivisible unit of execution. Also referred to as an instruction.
statement test(ing)
Control-flow-based test design technique that at the least requires that every executable statement of the program has been executed once.
statement coverage
The percentage of executable statements that have been exercised by a test suite.
static analysis
Analysis of a document (e.g., requirements or code) carried out without executing it.
static analyzer
A tool that carries out static analysis.
static testing
Testing of a component or system at the specification or implementation level without execution of any software (e.g., using reviews or static analysis).
stress testing
Test of system behavior with overload. For example, running it with too high data volumes, too many parallel users, or wrong usage.
- See also robustness.
structural test(ing), structure-based test(ing)
White box test design technique in which the test cases are designed using the internal structure of the test object. Completeness of such a test is judged using coverage of structural elements (for example, branches, paths, data). General term for control- or data-flow-based test.

<!-- p.283 -->
- Glossary stub
- A skeletal or special-purpose implementation of a software component, needed in component or integration testing and used to replace or simulate not-yet-developed components during test execution.
syntax testing
- A test design technique in which test cases are designed based on a formal definition of the input syntax.
system integration testing
- Testing the integration of systems (and packages); testing interfaces to external organizations (e.g., Electronic Data Interchange, Internet).
system testing
- The process of testing an integrated system to ensure that it meets specified requirements.
technical review
- A peer group discussion activity that focuses on achieving consensus on the technical approach to be taken. A technical review is also known as a peer review.
test
- A set of one or more test cases test automation
- The use of software tools to design or program test cases with the goal to be able to execute them repeatedly using the computer.
- To support any test activities by using software tools. test basis
- All documents from which the requirements of a component or system can be inferred. The documentation on which the design and choice of the test cases is based.
test bed
- An environment containing hardware, instrumentation, simulators, soft­ ware tools, and other support elements needed to conduct a test. Also called test environment. Also used as an alternative term for test harness.
test case
- A set of input values, execution preconditions, expected results, and execution postconditions developed for a particular objective or test con­

<!-- p.284 -->
- Glossary dition, such as to exercise a particular program path or to verify compli­ ance with a specific requirement.
test case explosion
Expression for the exponentially increasing work for an exhaustive test with increasing numbers of parameters.
test case specification
A document specifying a set of test cases.
test condition
An item or event of a component or system that can be verified by one or more test cases, such as, for example, a function, transaction, feature, qual­ ity attribute, or structural element.
test coverage
- See coverage.
test cycle
- Execution of the fundamental test process against a single identifiable release of the test object. Its end result are orders for defect corrections or changes.
- Execution of a series of test cases.
test data
- Input or state values for a test object and the expected results after ex­ ecution of the test case.
- Data that exists (for example, in a database) before a test is executed and that affects or is affected by the component or system under test.
test design technique
A planned procedure (based on a set of rules) used to derive and/or select test cases. There are specification-based, structure-based, and experiencebased test design techniques. Also called test technique.
test driver
- See driver.
test effort
The resources (to be estimated or analyzed) for the test process.
test environment
- See test bed.

<!-- p.285 -->
- Glossary test evaluation
- Analysis of the test protocol or test log in order to determine if failures have occurred. If necessary, these are assigned a classification.
test execution
- The process of running test cases or test scenarios (an activity in the test process) that produce actual result(s).
test harness (test bed)
- A test environment comprising all stubs and drivers needed to execute test cases. Even logging and evaluation tasks may be integrated into a test harness.
test infrastructure
- The artifacts needed to perform testing, consisting usually of test environ­ ments, test tools, office environment for the testers and its equipment, and other tools (like mail, Internet, text editors, etc.).
testing
- The process consisting of all life cycle activities, both static and dynamic, concerned with planning, preparation, and evaluation of software prod­ ucts and related work products to determine that they satisfy specified requirements, to demonstrate that they are fit for purpose and to detect defects.
test interface
- See Point of Control (PoC) and Point of Observation (PoO). test level
- A group of test activities that are executed and managed together. A test level is linked to the responsibilities in a project. Examples of test levels are component test, integration test, system test, and acceptance test (from the generic V-model).
test log
- The written result of a test run or a test sequence (in the case of automated tests often produced by test tools). From the log it must be possible to see which parts were tested when, by whom, how intensively, and with what result.
test logging
- The process of recording information about tests executed into a test log.

<!-- p.286 -->
- Glossary test management
- The planning, estimating, monitoring, control, and evaluation of test activities, typically carried out by a test manager.
- Group of persons responsible for a test.
test method
- See test design technique.
test metric
A measurable attribute of a test case, test run, or test cycle, including measurement instructions.
test object
The component, integrated partial system, or system (in a certain version)
that is to be tested.
test objective
A reason or purpose for designing and executing a test. Examples are as follows:
- General objective: Finding defects.
- Finding special defects using suitable test cases.
- Showing that certain requirements are fulfilled in or by the test object as a special objective for one or more test cases.
test oracle
An information source to determine expected results of a test case (usually the requirements definition or specifications).
- A test oracle may also be an existing system (for a benchmark), other software, a user manual, or an individual's specialized knowledge, but it should not be the code. This is because then the code is used as a basis for testing, thus it is tested against itself.
test phase
A set of related activities (in the test process) that are intended for the design of an intermediate work product (for example, design of a test specification). This term differs from test level!
test plan
A document describing the scope, approach, resources, and schedule of intended test activities (from [IEEE 829-1998]).
- It identifies, among other test items, the features to be tested, the test­ ing tasks, who will do each task, the degree of tester independence, the test environment, the test design techniques, and the techniques for measuring

<!-- p.287 -->
- Glossary results with a rationale for their choice. Additionally, risks requiring con­ tingency planning are described. Thus, a test plan is a record of the test planning process.
- The document can be divided into a master test plan or a level test plan.
test planning
- The activity of establishing or updating a test plan. test procedure / test script / test schedule
- Detailed instructions about how to prepare, execute, and evaluate the results of a certain test case.
- A document specifying a sequence of actions for the execution of a test.
test process
- The fundamental test process comprises all activities necessary for the test in a project, such as test planning and control, test analysis and design, test implementation and execution, evaluation of exit criteria and reporting, and test closure activities.
test report
- An alternative term for test summary report. test result
- All documents that are written during a test cycle (mainly the test log and its evaluation).
- Release or stopping of a test object (depending on the number and se­ verity of failures discovered).
test robot
- A tool to execute tests that uses open or accessible interfaces of the test objects (for example, the GUI) to feed in input values and read their reactions.
test run
- Execution of one or several test cases on a specific version of the test object. test scenario
- A set of test sequences.

<!-- p.288 -->
- Glossary test schedule
- A list of activities, tasks, or events of the test process identifying their intended start and finish dates and/or times and interdependencies
- (among others, the assignment of test cases to testers).
- List of all test cases, usually grouped by topic or test objective.
test script
Instructions for the automatic execution of a test case or a test sequence (or higher-level control of further test tools) in a suitable programming language.
test specification
- A document that consists of a test design specification, test case specification and/or test procedure specification.
- The activity of specifying a test, typically part of "test analysis and design" in the test life cycle.
test strategy
- Distribution of the test effort over the parts to be tested or the quality characteristics of the test object that should be fulfilled. Selection and definition of the order (or the interaction) of test methods and the order of their application on the different test objects. Definition of the test coverage to be achieved by each test method.
- Abstract description of the test levels and their corresponding start and exit criteria. Usually, a test strategy can be used for more than one project.
test suite / test sequence
A set of several test cases in which the postcondition of one test is often used as the precondition for the next one.
test summary report
A document summarizing testing activities and results. It also contains an evaluation of the corresponding test items against exit criteria. Also called test report.
test technique
- See test design technique.
- A combination of activities to systematically design a test work product. In addition to designing test cases, test techniques are availa­ ble for activities such as test estimation, defect management, product risk analysis, test execution, and reviews.

<!-- p.289 -->
- Glossary testability
- Amount of effort and speed with which the functionality and other characteristics of the system (even after each maintenance) can be tested.
- Ability of the tested system to be tested. (Aspects are openness of the interface, documentation quality, ability to partition the system into smaller units, and ability to model the production environment in the test environment.)
tester
- An expert in test execution and reporting defects with knowledge about the application domain of the respective test object.
- A general term for all people working in testing. test-first programming
- Software development process where test cases defining small controllable implementation steps are developed before the code is developed. Also called test-first design, test-first development, test-driven design, or test- driven development.
testing
- The process consisting of all life cycle activities, both static and dynamic, concerned with planning, preparation and evaluation of software products and related work products to determine that they satisfy specified require­ ments, to demonstrate that they are fit for purpose and to detect defects.
testware
- All documents and possibly tools that are produced or used during the test process and are required to plan, design, and execute tests. Such docu­ ments may include scripts, inputs, expected results, setup and clean-up procedures, files, databases, environment, and any additional software or utilities used in testing. Everything should be usable during maintenance and therefore must be transferable and possible to update.
traceability
- The ability to identify related items in documentation and software, espe­ cially requirements with associated tests.
tuning
- Changing programs or program parameters and/or expanding hardware to optimize the time behavior of a hardware/software system.

<!-- p.290 -->
- Glossary unit testing
- See component testing.
unit test
- See component test.
unnecessary test
A test that is redundant with another already present test and thus does not lead to new results.
unreachable code
Code that cannot be reached and therefore is impossible to execute.
use case
A sequence of transactions in a dialogue between an actor and a compo­ nent or system with a tangible result. An actor can be a user or anything that can exchange information with the system.
use case testing
A black box test design technique in which test cases are designed to exe­ cute scenarios of use cases.
user acceptance test
An acceptance test on behalf of or executed by users.
validation
Testing if a development result fulfills the individual requirements for a specific use.
verification
- Checking if the outputs from a development phase meet the require­ ments of the phase inputs.
- Mathematical proof of correctness of a (partial) program.
version
Development state of a software object at a certain point of time. Usually given by a number.
- See also configuration.
V-model (generic)
A framework to describe the software development life cycle activities from requirements specification to maintenance. The V-model illustrates how testing activities can be integrated into each phase of the software development life cycle and how intermediate products can be verified and validated. Many different variants of the V-model exist nowadays.

<!-- p.291 -->
- Glossary volume testing
- Testing in which large amounts of data are manipulated or the system is subjected to large volumes of data.
- See also stress testing and load testing. walkthrough
- A manual, usually informal review method to find faults, defects, unclear information, and problems in written documents. A walkthrough is done using a step-by-step presentation by the author. Additionally, it serves to gather information and to establish a common understanding of its con­ tent. Note: For ISTQB purposes, a walkthrough is a formal review as opposed to the informal review.
white box test design technique
- Any technique used to derive and/or select test cases based on an analysis of the internal structure of the test object (see also structural test).

<!-- p.292 -->
- Literature

#### Literature
[Adrion 82] Adrion, W.; Branstad, M.; Cherniabsky, J.: "Validation, Verification and Tes­
- ting of Computer Software," Computing Surveys, Vol. 14, No 2, June 1982, pp. 159–192.
[Bach 04] Bach, J.: "Exploratory Testing," in [van Veenendaal 04], pp. 209–222.
[Bashir 99] Bashir, I.; Paul, R.A.: "Object-oriented integration testing," Automated Soft­
- ware Engineering, Vol. 8, 1999, pp. 187–202.
[Bath 08] Bath, G.; McKay, J.: The Software Test Engineer's Handbook. A Study Guide for the
- ISTQB Test Analyst and Technical Test Analyst Advanced Level Certificates, Rocky
- Nook, 2008.
[Bath 13] Bath, G.; Veenendal, E.V.: Improving the Test Process. Implementing Improvement
- and Change - A Study Guide for the ISTQB Expert Level Module, Rocky Nook, 2013.
[Bath 14] Bath, G.; McKay, J.: The Software Test Engineer's Handbook. A Study Guide for the
- ISTQB Test Analyst and Technical Test Analyst Advanced Level Certificates, 2nd edition,
- Rocky Nook, 2014.
[Beck 00] Beck, K.: Extreme Programming, Addison-Wesley, 2000.
[Beedle 01] Beedle, M.; Schwaber, K.: Agile Software Development with SCRUM, Prentice
- Hall, 2001.
[Beizer 90] Beizer, B.: Software Testing Techniques, Van Nostrand Reinhold, 1990.
[Beizer 95] Beizer, B.: Black-Box Testing, John Wiley & Sons, 1995.
[Binder 99] Binder, R.V.: Testing Object-Oriented Systems, Addison-Wesley, 1999.
[Black 02] Black, R.: Managing the Testing Process: Practical Tools and Techniques for
- Managing Hardware and Software Testing, 2nd ed., John Wiley & Sons, 2002.
[Black 03] Black, R.: Critical Testing Processes, Addison-Wesley, 2003.
[Black 08] Black, R.: Advanced Software Testing—Vol. 1, Guide to the ISTQB Advanced Cer­
- tification as an Advanced Test Analyst, Rocky Nook, 2008.
[Black 09] Black, R.: Advanced Software Testing—Vol. 2, Guide to the ISTQB Advanced Cer­
- tification as an Advanced Test Manager, Rocky Nook, 2009.
[Black 11] Black, R.: Advanced Software Testing—Vol. 3, Guide to the ISTQB Advanced Cer­
- tification as an Advanced Technical Test Analyst, Rocky Nook, 2011.
[Bleek 08] Bleek, W.-G.; Henning, W.: Agile Softwareentwicklung, dpunkt.verlag, 2008.
[Boehm 73] Boehm, B. W.: "Software and Its Impact: A Quantitative Assessment," Data­
- mation, Vol 19, No. 5, 1973, pp. 48–59.
[Boehm 79] Boehm, B. W.: "Guidelines for Verifying and Validation Software Require­
- ments and Design Specifications," Proceedings of Euro IFIP 1979, pp. 711–719.

<!-- p.293 -->
- Literature
- [Boehm 81] Boehm, B. W.: Software Engineering Economics, Prentice Hall, 1981.
- [Boehm 86] Boehm, B. W.: "A Spiral Model of Software Development and Enhancement,"
- ACM SIGSOFT, August 1986, pp. 14–24.
- [Bourne 97] Bourne, K. C.: Testing Client/Server Systems, McGraw-Hill, 1997.
- [Bush 90] Bush, M.: "Software Quality: The use of formal inspections at the Jet Propulsion
- Laboratory," Proceedings of the 12th ICSE, IEEE 1990, pp. 196–199.
- [Chow 78] Chow, T.: "Testing Software Design Modeled by Finite-State Machines," IEEE
- Transactions on Software Engineering, Vol. 4, No 3, May 1978, pp. 178–187.
- [Clarke et al. 85] Clarke, L.A.; Podgurski, A.; Richardson, D.J.; Zeil, S.J.: "A Comparison of
- Data Flow Path Selection Criteria," Proceedings of the 8th International Conference on Software Engineering, August 1985, pp. 244–251.
- [CMMI 02] Capability Maturity Model® Integration, Version 1.1, CMMI for Systems Engi­ neering, Software Engineering, Integrated Product and Process Development, and
- Supplier Sourcing (CMMISE/SW/IPPD/SS, V1.1), Staged Representation, CMU/SEI-
- 2002-TR-012, 2002.
- [DeMarco 93] DeMarco, T.: "Why Does Software Cost So Much?", IEEE Software, March
- 1993, pp. 89–90.
- [Fagan 76] Fagan, M. E.: "Design and Code Inspections to Reduce Errors in Program
- Development," IBM Systems Journal, Vol. 15, No. 3, 1976, pp. 182–211.
- [Fenton 91] Fenton, N. E.: Software Metrics, Chapman&Hall, 1991.
- [Fewster 99] Fewster, M.; Graham, D.: Software Test Automation, Effective use of test execu­ tion tools, Addison-Wesley, 1999.
- [Freedman 90] Freedman, D. P.; Weinberg, G. M.: Handbook of Walkthroughs, Inspections, and Technical Reviews: Evaluating Programs, Projects, and Products, 3rd ed., Dorset
- House, 1990.
- [Gerrard 02] Gerrard, P.; Thompson, N.: Risk-Based E-Business Testing, Artech House,
- [Gilb 96] Gilb, T.; Graham, D.: Software Inspections, Addison-Wesley, 1996.
- [Gilb 05] Gilb, T.: Competitive Engineering: A Handbook for Systems & Software Enginee­ ring Management Using Planguage, Butterworth-Heinemann, Elsevier, 2005.
- [Hetzel 88] Hetzel, W. C.: The Complete Guide to Software Testing, 2nd ed., John Wiley &
- Sons, 1988.
- [Howden 75] Howden, W.E.: "Methodology for the Generation of Program Test Data,"
- IEEE Transactions on Computers, Vol. 24, No. 5, May 1975, pp. 554–560.
- [Jacobson 99] Jacobson, I.; Booch, G., Rumbaugh, J.: The Unified Software Development
- Process, Addison-Wesley, 1999.
- [Koomen 99] Koomen, T.; Pol, M.: Test Process Improvement: A Practical Step-by-Step
- Guide to Structured Testing, Addison-Wesley, 1999.
- [Kung 95] Kung, D.; Gao, J.; Hsia, P.: "On Regression Testing of Object-Oriented Pro­ grams," Journal of Systems and Software, Vol. 32, No. 1, Jan 1995, pp. 21–40.
- [Link 03] Link, J.: Unit Testing in Java: How Tests Drive the Code, Morgan Kaufmann, 2003.
- [Martin 91] Martin, J.: Rapid Application Development, Macmillan, 1991.
- [McCabe 76] McCabe, T. J.: "A Complexity Measure," IEEE Transactions on Software Engi­ neering, Vol. SE-2, No. 4, 1976, pp. 308–320.
- [Musa 87] Musa, J.: Software Reliability Engineering, McGraw-Hill, 1998.

<!-- p.294 -->
- Further Recommended Literature
[Myers 79] Myers, G.: The Art of Software Testing, John Wiley & Sons, 1979.
[Pol 98] Pol, M.; van Veenendaal, E.: Structured Testing of Information Systems – an Intro­
- duction to Tmap, Kluver, 1998.
[Pol 02] Pol, M.; Teunissen, R.; van Veenendaal, E.: Software Testing, A Guide to the TMap
- Approach, Addison-Wesley, 2002.
[Rothermel 94] Rothermel, G; Harrold, M.-J.: "Selection Regression Test for Object-Ori­
- ented Software," Proceedings of the International Conference on Software Mainte­ nance, 1994, pp. 14–25.
[Royce 70] Royce, W. W.: "Managing the development of large software systems," IEEE
- WESCON, Aug. 1970, pp. 1–9 (reprinted in Proceedings of the 9th ICSE, 1987, Mon­ terey, CA., pp. 328–338).
[Spillner 08] Spillner, A.; Rossner, T.; Winter, M.; Linz, T.: Software Testing Practice: Test
- Management. A Study Guide for the Certified Tester Exam ISTQB Advanced Level.
- Rocky Nook, Santa Barbara, 2008.
[Spillner 00] Spillner, A.: "From V-model to W-model – Establishing the Whole Test Pro­
- cess", Proceedings Conquest 2000 – Workshop on "Testing Nonfunctional Software
- Requirements, " Sept. 2000, Nuremberg, pp. 221-231.
[Stapleton 02] Stapleton, J. (ed.): DSDM: Business Focused Development (Agile Software
- Development Series), Addison-Wesley, 2002.
[van Veenendaal 04] van Veenendaal, E. (ed.): The Testing Practitioner, UTN Publishers,
[Vigenschow 2010] Vigenschow, U.: Testen von Software und Embedded Systems,
- dpunkt.verlag, Heidelberg, 2nd ed., 2010.
[Winter 98] Winter, M.: Managing Object-Oriented Integration and Regression Testing,
- Proceeding of the 6th euroSTAR 98, Munich, 1998, pp. 189–200.

#### Further Recommended Literature
Buwalda, H.; Jansson, D.; Pinkster, I.: Integrated Test Design and Automation, Using the
- TestFrame Methods, Addison-Wesley, 2002.
Dustin, E.; Rashka, J.; Paul, J.: Automated Software Testing, Introduction, Management and
- Performance, Addison-Wesley, 1999.
Jorgensen, Paul C.: Software Testing – A Craftman's Approach, 2nd ed., CRC Press, 2002.
Kaner C.; Falk, J.; Nguyen, H. Q.: Testing Computer Software, 2nd ed., John Wiley & Sons,
Kit, E.: Testing in the Real World, Addison-Wesley, 1995.
Ould, M. A.; Unwin, C.: (ed.): Testing in Software Development, Cambridge University
- Press, 1986.
Perry, W. E.: Effective Methods for Software Testing, John Wiley & Sons, 2000.
Roper, M.: Software Testing, McGraw-Hill, 1994.
Royer, T. C.: Software Testing Management, Prentice Hall, 1993.
Whittaker, J.: How to Break Software, Addison-Wesley, 2003.

<!-- p.295 -->
- Literature

#### Standards
- [BS 7925-1] British Standard BS 7925-1, Software Testing, Part 1: Vocabulary, 1998.
- [BS 7925-2] British Standard BS 7925-2, Software Testing, Part 2: Software Component
- Testing, 1998. This standard was the basis for the British Computer Society ISEB cer­ tification and the earlier version of the ISTQB certification. It will be revised and, over time, superseded by ISO/IEC 29119.
- [EN 50128] EN 50128:2001, Railway applications – Communication, signaling and pro­ cessing systems – Software for railway control and protection systems, European
- Committee for Electrotechnical Standardization.
- [IEEE 610.12] IEEE Std 610.12-1990, IEEE Standard Glossary of Software Engineering
- Terminology. Superseded by IEEE Std. 24765-2010 – IEEE Systems and software engi­ neering – Vocabulary.
- [IEEE 730-2002] IEEE Std 730-2002, IEEE Standard for Software Quality Assurance Plans.
- [IEEE 730-2013] IEEE Std 730-2013, IEEE Standard for Software Quality Assurance Pro­ cesses.
- [IEEE 828] IEEE Std 828-2012, IEEE Standard for Configuration Management in Systems and Software Engineering.
- [IEEE 829] IEEE Std 829-1998, IEEE Standard for Software Test Documentation (under revision, new edition probably in 2006).
- [IEEE 829-2008] IEEE Std 829-2008, IEEE Standard for Software and System Test Docu­ mentation (revision of IEEE Std 829-1998).
- [IEEE 830] IEEE Std 830-1998, Recommended Practice for Software Requirements Speci­ fications.
- [IEEE 982] IEEE Std 982.2-2003, IEEE Standard Dictionary of Measures of the Software
- Aspects of Dependability.
- [IEEE 1008] IEEE Std 1008-1987, IEEE Standard for Software Unit Testing.
- [IEEE 1012] IEEE Std 1012-2012, IEEE Standard for System and Software Verification and
- Validation.
- [IEEE 1028] IEEE Std 1028-2008, IEEE Standard for Software Reviews and Audits.
- [IEEE 1044] IEEE Std 1044-2009, IEEE Standard Classification for Software Anomalies.
- [IEEE 1219] IEEE Std 1219-1998, IEEE Standard for Software Maintenance.
- [IEEE/IEC 12207] IEEE/EIA Std 12207-2008: Information Technology – Software life cycle processes.
- [ISO 9000] ISO 9000:2005, Quality management systems – Fundamentals and vocabulary
- [ISO 9001] ISO 9001:2008, Quality management systems – Requirements.
- [ISO 90003] ISO/IEC 90003:2004, Software Engineering – Guidelines for the application of ISO 9001:2000 to computer software.
- [ISO 9126] ISO/IEC 9126-1:2001, Software Engineering – Product quality – Part 1: Qua­ lity model, Quality characteristics and sub characteristics.
- [ISO 9241] ISO 9241-1:2002-02 (D), Ergonomic requirements for office work with visual display terminals (VDTs) – Part 1: General introduction. (ISO 9241-1:1997), contains revision AMD 1:2001.

<!-- p.296 -->
- WWW Pages
[ISO 14598] ISO/IEC 14598-1:1996, Information Technology – Software Product Evalua­
- tion – Part 1: General Overview. This standard has been revised by: ISO/IEC
- 25040:2011
[ISO 25010] ISO/IEC 25010:2011, Systems and software engineering — Systems and soft­
- ware Quality Requirements and Evaluation (SQuaRE) -- System and software quality models.
[ISO 25012]. ISO/IEC 25012:2008, Software engineering -- Software product Quality
- Requirements and Evaluation (SQuaRE) -- Data quality model
[ISO 29119] This is a new series of standards on software testing. This series is basis of the
- syllabus valid from 2015.
ISO/IEC/IEEE 29119-1:2013 Software and systems engineering – Software testing – Part
- 1: Concepts and definitions
ISO/IEC/IEEE 29119-2:2013 Software and systems engineering – Software testing – Part
- 2: Test processes
ISO/IEC/IEEE 29119-3:2013 Software and systems engineering – Software testing – Part
- 3: Test documentation
ISO/IEC/IEEE 29119-4 (Draft International Standard in Feb 2014) Standard Systems and
- software engineering—Software testing—Part 4: Test techniques
[RTCA-DO 178] RTCA-DO Std 178B, Radio Technical Commission for Aeronautics,
- Software Considerations in Airborne Systems and Equipment Certification, RTCA
- Inc., 1992. DO178C Software Considerations in Airborne Systems and Equipment
- Certification (new Version "C" of the standard from 2010).

#### WWW Pages
[URL: ACM Ethics] http://www.acm.org/about/code-of-ethics The Association for Com­
- puting Machinery (ACM) Code of Ethics and Professional Conduct.
[URL: BCS] http://www.bcs.org/ The BCS, British Computer Society.
[URL: BCS SIGIST] http://www.testingstandards.co.uk/ Website of the BCS SIGIST Stan­
- dards Working Party.
[URL: FDA] http://www.fda.gov/ US Food and Drug Administration.
[URL: FMEA] http://de.wikipedia.org/wiki/FMEA Failure Mode and Effects Analysis.
[URL: Graham] http://www.dorothygraham.co.uk Home page of Dorothy Graham, A.B.,
- M.Sc.
[URL: GTB] http://www.german-testing-board.info/englisch.html/
- German Testing Board.
[URL: HTML] http://www.w3.org/html/wg/ Hypertext Markup Language Homepage
- definition by the World Wide Web Consortium (W3C).
[URL: IEEE] http://standards.ieee.org Information about IEEE standards.
[URL: IEEE Ethics] http://www.ieee.org/about/corporate/governance/p7-8.html
- The IEEE Code of Ethics.
[URL: ISEB] http://www.iseb.org.uk Information Systems Examination Board (ISEB).
[URL: ISO] http://www.iso.org/ The International Organization for Standardization (ISO)
- website.

<!-- p.297 -->
- Literature
- [URL: ISTQB] http://www.istqb.org International Software Testing Qualifications Board.
- [URL: ISTQB Members] http://www.istqb.org/ ISTQB Worldwide lists all current interna­ tional ISTQB members.
- [URL: NIST Report] http://www.nist.gov/director/planning/upload/report02-3.pdf The
- Economic Impacts of Inadequate Infrastructure for Software Testing,National Insti­ tute of Standards & Technology, USA, May 2002.
- [URL: pairwise] http://www.pairwise.org/ This website contains information about the pairwise combination testing technique and links to opensource, freeware, and com­ mercial tools to support it.
- [URL: Parnas] http://en.wikipedia.org/wiki/David_Parnas Information about Dr. David
- Lorge Parnas.
- [URL: Pol] http://www.polteq.com/en/over-polteq/martin-pol Information by and about
- Martin Pol.
- [URL: RBS] http://www.rbcs-us.com/software-testing-resources/articles RBCS Library
- (papers by Rex Black and others).
- [URL: rockynook]Rocky Nook, the publisher of this book. Rocky Nook maintains a web­ site with updates for this book at [URL: softwaretest-knowledge].
- [URL: Schaefer] http://www.softwaretesting.no Home page of Hans Schaefer.
- [URL: SEPT] http://www.12207.com/index.html Software Engineering Process Techno­ logy Company (SEPT), Supplying Software Engineering Standards Information to the
- World.
- [URL: softwaretest-knowledge] http://www.softwaretest-knowledge.de
- Website with information about this book, its English and German corollary, and other books for the Certified Tester to further their education.
- [URL: SWEBOK] http://www.computer.org/portal/web/swebok Guide to the Software
- Engineering Body of Knowledge, SWEBOK V3.0, 2014.
- [URL: TestBench] http://www.imbus.de/english/imbus-testbench/ Website for imbus
- TestBench.
- [URL: Tool-List] http://www.imbus.de/english/test-tool-list/ Overview of testing tools;
- See also http://opensourcetesting.org, Open Source Tools for Software Testing Profes­ sionals.
- [URL: UML] http://www.uml.org/ Home page of Object Management Group (OMG).
- [URL: V-model XT] http://fourever.sourceforge.net/. The flexible V-model can be down­ loaded here.
- [URL: XML] http://www.w3.org/XML/ Extensible Markup Language home page of the
- World Wide Web Consortium (W3C)
- [URL: xunit] http://www.junit.org Component testing framework for Java. See also http:// opensourcetesting.org/, Open Source Tools for Software Testing Professionals.

<!-- p.298 -->
- Index

#### Index
A
- C capture-replay tool 212 acceptance 62
- CASE tool 206 acceptance test 41, 61, 62, 77
- CAST tool 206 acceptance test environment 62
- cause-effect graph 136 accreditation 2
- cause-effect-graph analysis 136 actual result 7, 36
- certificate 3 ad-hoc-integration 57
- certification program for software testers 2 adaptability 13
- certified tester 3, 173, 245 adequacy 11
- certified tester examination 245 alpha test 64
- change 199, 200 analysator 95–97
- change control board 199 analysis 79, 95, 96
- change related test 77 static A. 13, 95, 97 change request 81, 199, 201, 208, 254 analysis tool 97
- changeability 13 analyzability 13
- checklist oriented testing 187 anomaly 98, 99
- checklists 83, 86 atomic partial condition 152
- checkpoint 213 audit 202
- class 40 author 84, 86, 102
- class test 42 client/server system 216
B
- code 208 backbone integration 57
- code based test 145
BCS (British Computer Society) 2
- code change 208 bespoke software 252
- code coverage 166, 179, 262 beta test 64
- code of ethics 35 black box technique 23, 108, 110
- command-driven test 214 blocked test 190
- comparator 215 bottom-up integration 57
- compiler 97 boundary value analysis 121
- complete test 13 branch test 146
- compliance 91, 97 buddy testing 45
- component specification 40 business process analysis 71
- component test 15, 40 ff, 77, 170 business process-based test 71
- components 178

<!-- p.299 -->
- Index concrete test case 23, 25, 130
- defect correction cost 180 condition 146, 149, 151, 152, 153
- defect cost 180 condition coverage
- direct 180 multiple 152
- indirect 180 simple 146
- defect database 191 condition test 255, 264
- defect finding rate 30 configuration 50, 60, 200
- defect management 192, 198, 203 configuration audit 201
- defect masking (fault masking) 7 configuration management 200, 201, 203
- defect priority 196 configuration object 201
- defect status (or state) 195, 197, 201 conformity 13, 92
- defect status models 207, 208 control flow 14
- defined condition test 146 control flow analysis 99
- degree of coverage 109, 120, 149 control flow graph 14, 146
- delivery (release) 191 control flow-based test 145
- developer test 45 conventions 96
- development model 17, 39, 69 correctness 12
- development process 17, 39, 79, 86, 88, 182 cost aspects 180
- direct failure cost 180 cost based metrics 190
- dummy 105 coverage 119, 215
- dynamic test 105 coverage analysis 215
- tool 211 coverage analyzer 215, 218 customer 40, 58, 61, 65, 200
- E ease of learning 12
D
- economic aspects 180 damage 187
- efficiency 11, 13, 47 probability 187
- employee qualification 87, 172–174 data flow analysis 98
- environment 43, 53, 59, 175, 179, 182, 186, 188, 191, data flow anomaly 97
- 237, 241, 266, 272, 273 data flow based test 16
- equivalence class 114 data quality 59, 188, 217
- equivalence class partitioning 110 data security 64, 73
- error handling 72 data-driven test 214
- error message 64, 193, 208 dead program statements 28
- error tolerance 12 debugger 212
- error, mistake 6, 15, 26 debugging 8
- evaluation 221 decision table 136, 138
- exception handling 46 decision test 148, 149, 257
- exit criteria 19, 28, 37, 102, 105 defect 6, 7, 46, 52, 65, 67, 208
- expected behavior 7, 22, 123, 135 defect cause 7
- experience based test design 105, 161 defect class 29, 190
- exploratory testing 23, 161 defect classification 195 defect correction 190
- extreme programming 17, 69, 94

<!-- p.300 -->
- Index
F
- M failure 6, 7, 15, 16, 26
- maintenance 31 failure analysis 116, 180
- management review 89 failure based metrics 190
- mass test 95 fault (or defect) 7
- master test plan 177 fault revealing test case 261
- maturity 12, 182, 183 field test 64
- maturity level 218 follow-up 85, 89
- measures 28 functional system design 40
- metrics 190 functional test 46, 70
- cost based 190 functionality 11
- failure based 190 fundamental test process 17
- test case based 190 test object based 190 milestone 17
G
- mock 105
Generic V-model 210
- model-based testing 186
German Testing Board 281
- moderator 83, 84, 86, 102
GUI (graphical user interface) 215
- module 40, 42 module test 42
I
- monitor 216 multiple condition test 146, 152 implementation 40, 46 incremental development 68 indirect defect cost 180
- N informal review 92
- negative test 210 inspection 80, 90, 92
- nonfunctional test 12, 72 inspector 87, 90
- test tool 216 instrumentation 160 integration strategy 55
- P integration test 41, 53, 57, 171 interoperability 12
- partial condition intuitive test case design 109
- atomic 152
ISEB 2
- patch 196
ISTQB 2
- path test 146, 156 paths 98
K
- performance test 72 phase 41, 42 keyword-based testing 214
- point of control 108 keyword-driven test 214
- point of observation 108 portability 11, 13
L
- priorization 177 priorization of tests 21, 177, 178 level test plan 177
- process standard 202 load test 10, 72, 216 logical test case 23
- product management 200

<!-- p.301 -->
- Index product risks 188
- preparation 83 success factors 94 product standard 202
- technical 91 production environment 59, 67
- review meeting 83 program statements
- review team 81–86 dead 148
- review type 82 programming 40
- reviewable state 82 project 14, 15, 178
- reviewer 87 project management 200
- rework 85 project manager 56
- risk 15, 16, 188 project plan 56
- risk management 188 project planning 56
- risk-based testing 186 project risks 187
- robustness test 212 roles 22, 83, 84
Q qualification 174
- S qualification profiles 172
- safety 16 quality assurance plan 174
- safety critical system 16 quality characteristic 11, 178
- script 208, 210 quality goals 183
- selection 21, 27, 65, 76 selection criteria 93
R
- selection process 220 random test 144
- side effects of changes 68 recorder 87
- simulator 212 recoverability 12
- smoke test 26, 144 regression test 200, 219
- software development models 17 regression test capability 214
- software failure 12 release 190–192, 219, 229, 232, 267
- software maintenance 65 reliability 11, 12
- software quality 11 requirements 6, 9, 21, 22, 40, 58, 60, 70, 176, 177, 207
- software quality and testability 11 requirements based test 70
- software test requirements definition 40
- foundations 33 requirements management 206
- general principles 5 terms and motivation 6 resources 189
- source code 23, 209 response time 216
- specification 16, 22, 48 responsibility 86
- spiral model 17 retest 74
- stability 13 reuse 186
- standard software 62 review 17, 80, 99, 102
- standards 97, 202 informal 92
- state machine 128 introduction 83
- state transition model 128, 130 management 86 planning 82
- state-based test 186

<!-- p.302 -->
- Index statement 146
- module 42 negative 210 statement coverage 146, 148
- nonfunctional 12, 72 statement test 146
- of conditions 8, 25 static analysis 13, 95, 97
- performance 72, 216 static test 53, 79
- priorization of 21, 177, 178 tool 210 qualification regression 172, 190, 208, 219 status follow-up 85
- random 144 stress test 72
- regression testable 74, 219 structural test 74
- requirements-based 70, 71, 207 structure-based test 74
- risk-based 188 structured walkthrough 79, 89
- robustness 212 stub 105
- smoke 144 syntax test 144
- standards 202 system architecture 40, 56
- state-based 135, 186 system design
- static 53 functional 40 stress 72 technical 40 structural 74 system requirements 206
- structure-based 74 system test 10, 15, 41, 58, 64, 66, 171
- syntax 144 system test practice 60
- system 10, 41, 60 ff, 171, 212, 217, 241, 262, 272 system, safety critical 15
- task 172 unit 42
T
- unnecessary 16 user acceptance 10, 31, 62, 63 technical review 92
- volume 72 technical system design 40
- test activities test 8
- test closure 30 alpha 64 test administrator 173 beta 64 test analysis 19, 22, 42 blocked 190 test approach 183, 184 business process-based 11 analytic vs. heuristic 186 change related 74 expert oriented 187 checklist oriented 187 preventative vs. reactive 185 code-based 145 test automation 75 complete (exhaustive) 13, 20 test automator 173, 214 component 15, 41 ff, 52, 54, 55, 77, 171 test basis 22, 23, 71, 209 control flow-based 13, 14, 16 test case data flow-based 16 concrete 23, 25, 139, 263 developer 31 fault revealing 261 dynamic 105 logical 23, 25, 139, 263 evaluation 28 unnecessary 120, 279 field 64 test case based metrics 190 functional 70 load 10, 72, 216

<!-- p.303 -->
- Index test case design
- test object 3, 9, 10, 43, 52, 275 test object-based metrics 190 experience based 109
- test of compatibility 73 intuitive 109
- test of contract acceptance 62 test case explosion 16
- test of data conversion 73, 217 test case specification 23, 25
- test of decisions 148, 149 test closure 30
- test of different configurations 73 test control 20, 172
- test of documentation 73 test cost
- test of maintainability 73 estimation 184
- test of new product versions 65 test coverage 21, 27, 29, 43, 133, 158, 165, 179, 182,
- test of reliability 73 test of robustness 73 test cycle
- test of security 73 control 20, 171, 192
- test of usability 73 planning 189
- test of user acceptance 63, 279 test data 9
- test oracle 23, 37 test data generator 209
- test organization 169 test design 22
- test person 10 test designer 173
- test plan test documentation 218
- after IEEE 829 176, 227 test driver 44, 53–59, 106, 212, 218, 222
- test planning 19, 20, 22, 23, 174, 192 test end 21, 177
- test planning work 175 test environment 26, 43, 53, 59, 60, 172, 173, 175, 194,
- test priorization 177
195, 212, 237, 272–274
- test process 9 test evaluation 200
- the fundamental 17 test execution
- test progress 172, 190, 191, 198 tools 212
- test result 190 test frame / test harness 25, 206, 212
- test robot 208, 212, 218, 222 test generator 210, 211
- test scenario 9 test goal 9, 31, 34, 50, 60, 106, 107, 152
- test script 208, 214 test implementation 18, 19, 23, 25
- regression able 214 test infrastructure 21, 25, 182
- test sequence 26 test intensity 120
- test specification 22 test lab 170
- tool 209 test leader 172
- test start criteria 179 test level 3, 10, 18, 39, 41, 233, 234, 237, 274
- test status report 190 test level plan 237
- test summary report (or test report) 30, 201 test log 56, 170, 193, 240, 274
- test team 32, 169 test logging 171
- test technique 5 test management 169
- test tool 205 test management tool 206
- introduction 218 test manager 172
- selection 218 test method 25
- types 205 test metrics 190
- test type 10

<!-- p.304 -->
- Index test work
- top-down integration 56 management 189 transaction 216 test-driven development 49, 109 test-first programming 49
- U testability 182
- UML – unified modeling language 141 tester 7, 28, 35, 173, 182
- understandability 12 testing
- unit test 42 change related 67 unnecessary test 16 command-driven 214 unnecessary test case 120 cost aspects 180 update 68 data-driven 214 usability 11, 12, 73 economic aspects in the life cycle 39 keyword-driven / action-word-driven 214 use case-based test 71, 141 maintenance related 65–67 use-case-diagram 142 model-based 210 user 40 new releases 68 user interface 212 risk 187 user test 10 with incremental development 68 testing psychology 31
- V tools
- V-model 18
- CASE 206
- CAST 206 generic 76 economy for dynamic tests 211 validation 41 for management and control of tests 206 verification 41 for nonfunctional test 216 version 65, 200, 201 for static test 210 version management 201 for test execution 208, 211 volume test 72 for test specification 209, 218 tool chain 208
- W tool introduction economy 219, 221
- walkthrough 89, 102 tool selection 220
- waterfall model 18 tool support 160 tool type 69
- white box technique 145

<!-- p.305 -->
- Index
