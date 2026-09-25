# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 18: Maturity Models

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 578–648 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.578 -->

#### Maturity Models
- We are the product of 4.5 billion years of fortuitous, slow biological evolution.
- There is no reason to think that the evolutionary process has stopped. Man is a transitional animal. He is not the climax of creation.
- — Carl Sagan

#### BASIC IDEA IN SOFTWARE PROCESS
The concept of a process plays an important role in today's software development. Without a repeatable process, the only repeatable results you are likely to produce are errors [1]. In the software engineering context, a process comprises a set of activities that are executed to develop software products. The activities find expressions in the form of methods, techniques, strategies, procedures, and practices. Those activities heavily rely on information repositories such as documents, standards, and policies. Different processes are driven by different goals and availability of resources. The concept of a process is applied not just to develop source code, but to other software-related products, such as a project plan, requirements document, design document, and user manual, as well. It is effective to follow a defined process because of the following benefits:
- The process can be repeated in subsequent projects.
- The process can be evaluated by using a variety of metrics, such as cost, quality, and time to deliver a product.
- Actions can be taken to improve the process to achieve better results.
A process for software development consists of several different processes for its different component tasks. For example, gathering the requirements of a system, constructing a functional specification of a system, designing a system, testing a system, and maintaining a system are different tasks to be performed in the life cycle of a software system. Those different tasks, which are quite different from each
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.579 -->
- 18.1 BASIC IDEA IN SOFTWARE PROCESS other, need different processes to be followed. A requirements gathering process is fundamentally different from a testing process. Similarly, a design process is very different from a testing process. However, some similarities between a maintenance process and a testing process cannot be ruled out because a maintenance task may involve significant changes to the design of the system as well as rigorous testing.
- Software testing is treated as a distinct process because it involves a variety of unique activities, techniques, strategies, and policies as explained in the following:
- Testing is performed to achieve the following objectives:
- Reveal defects in software products
- Show the extent to which a software system possesses different quality attributes, such as reliability, performance, stability, and scalability
- Testing begins almost at the same time as a project is conceptualized, and it lasts as long as the system is in existence.
- Testing is carried out by people with differing responsibilities in differ- ent phases of software development. Those different levels of testing are commonly known as unit testing, integration testing, system testing, and acceptance testing.
- A number of techniques can be applied at each level of testing for gener- ating test cases.
- A number of different testing strategies can be applied at different levels of testing.
- A number of metrics can be monitored to gauge the progress of testing.
- A number of metrics can be monitored to accurately reflect the different quality levels of a system.
- Testing is influenced by organizational policies, such as the level of quality to be achieved in a product, the fraction of the total budget for a project to be allocated to testing, and the duration of testing.
- Testing can be performed in a combination of manual and automated modes of execution of test cases.
- To be able to improve a defined process, organizations need to evaluate its capabilities and limitations. For example, the capability maturity model (CMM), developed by the Software Engineering Institute (SEI) at Carnegie Mellon University, allows an organization to evaluate its software development processes. The model supports incremental process improvement. For an organization, it is more practical to develop a continuously improving process than find one which is "just right." By recognizing the importance of testing as a distinct process—much different from an overall process for software development—a separate model, known as a testing maturity model (TMM), has been developed to evaluate a testing process. In addition, for an organization to be able to improve its testing process, the test process improvement (TPI) model has been developed.

<!-- p.580 -->
- MATURITY MODELS

#### CAPABILITY MATURITY MODEL
In software development processes we seek three desirable attributes as follows:
- 1. The products are of the highest quality. Ideally, a product should be free of defects. However, in practice, a small number of defects with less severe consequences are generally tolerated.
- 2. Projects are completed according to their plans, including the schedules.
- 3. Projects are completed within the allocated budgets.
However, developers of large software products rarely achieve the above three attributes. Due to the complex nature of software systems, products are released with known and unknown defects. The unknown defects manifest themselves as unexpected failures during field operation, that is, when we know that the system was released with unknown defects. In many organizations, software projects are often late and over budget. Due to the business angle in software development, it is important for the survival of organizations to develop low-cost, high-quality products within a short time. In order to move toward that goal, researchers and developers are devising new techniques and tools. However, introduction of new techniques and tools into a process must be carefully planned to effect improvements in products.
- While awarding a contract to an organization for a software product, the customer needs to gain confidence that the organization is capable of delivering the desired product. Such confidence can be gained by evaluating the capabilities of the organizations. The U.S. Department of Defense being a large customer of software systems, it wanted to evaluate the capabilities of its software contractors.
The Department of Defense wanted to have a framework to evaluate the maturity of software processes used by organizations. In circa 1986, the SEI at initiated the development of a framework to evaluate process maturity.
- The maturity level of a development process tells us to what extent the organization is capable of producing low-cost, high-quality software. Therefore, the evaluation framework is the CMM. After evaluating the current maturity level of a development process, organizations can work on improving the process to achieve the next higher level of process maturity. In the CMM framework, a process has five maturity levels. Before going into the details of different maturity levels, it is useful to have a glimpse of an immature process—an organization can be considered to be immature if it follows immature processes [2].
- On the one hand, an immature organization may not have a defined process, and, even if there is one, the organization may not follow it. Developers and managers react to problems when they occur, rather than take preventive measures to eliminate them or reduce the frequency of their occurrences. In other words, product and process problems are resolved in an ad hoc manner. Estimates of cost, schedule, and quality are highly inaccurate due to the absence of a measurement program to gather process data. Hence, projects overrun cost and time estimates by a large factor. There is no measurement program to evaluate product or process quality.

<!-- p.581 -->
- 18.2 CAPABILITY MATURITY MODEL
- On the other hand, a mature organization carries out its activities in a planned manner. Both process and product characteristics are measured to keep track of progress and quality of products. Estimates are more accurate due to following a rigorous measurement program. Employees are kept abreast of new developments through training. Continual effort is made to improve the quality of products while bringing down costs and lead times. Defined processes are continually updated to take advantage of new techniques, tools, and experience from past projects.
As an organization becomes more and more mature, standards and organizational policies play key roles in product development. Organizations become mature in an incremental manner; that is, processes are improved in an evolutionary approach, rather than effecting drastic changes.
- As an organization moves from one level to the next, its process capability improves to produce better quality software at a lower cost. The CMM defines five distinct levels of maturity, where level 1 is the initial level and level 5 is the highest level of process maturity.

#### CMM Architecture
First we explain the concept of a maturity level using Figure 18.1 followed by a detailed description of individual levels. Figure 18.1 can be read as follows:
- A maturity level indicates process capability and contains key process areas
- (KPAs). The KPAs for each level are listed in Figure 18.2.
- Maturity levels
- Indicate
- Contain
- Process capability
- Key process areas
- Achieve
- Organized by
- Goals
- Common features
- Address
- Contain
- Implementation or
- Key practices institutionalization
- Describe
- Infrastructure or activities
- CMM structure. (From ref. 3. © 2005 John Wiley & Sons.)
Figure 18.1

<!-- p.582 -->
- MATURITY MODELS
- Process change management
- Level 5: Optimizing
- Technology change management
- Continuously improving
- Defect prevention process
- Level 4: Managed
- Software quality management
- Predictable process
- Quantitative process management
- Peer review
- Intergroup coordination
- Software product engineering
- Integrated software management
- Level 3: Defined
- Training program
- Standard consistent process
- Organization process definition
- Organization process focus
- Software configuration management
- Software quality assurance
- Software subcontract management
- Level 2: Repeatable
- Software project tracking and oversight
- Disciplined process
- Software project planning
- Requirements management
- Level 1
Initial
- SW-CMM maturity levels. (From ref. 3. © 2005 John Wiley & Sons.)
Figure 18.2
- Key process areas are expected to achieve goals and are organized by common features.
- Common features contain key practices and address implementation or institutionalization of the key practices.
- Key practices describe infrastructure or activities.
- When the key practices are followed, the goals of the KPAs are expected to be achieved.
- A maturity level is reached by meeting all the goals of all the KPAs at that level.

#### Five Levels of Maturity and Key Process Areas
The five levels of process maturity and their KPAs are explained as follows. The
KPAs for each maturity level are listed in Figure 18.2.
- At this level, software is developed by following no process

**Level 1: Initial** model. There is not much planning involved. Even if a plan is prepared, it may not be followed. Individuals make decisions based on their own capabilities and skills.
There is no KPA associated with level 1. An organization reaches level 1 without making any effort.

<!-- p.583 -->
- 18.2 CAPABILITY MATURITY MODEL
- At this level, the concept of a process exists so that success

**Level 2: Repeatable** can be repeated for similar projects. Performance of the proven activities of past projects is used to prepare plans for future projects. This level can be summarized as being disciplined because processes are used for repeatability. All the processes are under the effective control of a project management system. The KPAs at level 2 are as follows:
- Requirements Management: It is important to establish a common under- standing between the customer and developers. Details of a project, such as planning and management, are guided by a common view of customer requirements.
- Software Project Planning: This means creating and following a reason- able plan for realizing and managing a project.
- Software Project Tracking and Oversight: This means making the progress of a project visible so that management is aware of the status of the project. Corrective actions can be taken if the actual progress of a project significantly deviates from the planned progress.
- Software Subcontract Management: This means evaluating, selecting, and managing suppliers or subcontractors.
- Software Quality Assurance: This means evaluating processes and prod- ucts to understand their effectiveness and quality.
- Software Configuration Management: This means ensuring the integrity of the products of a project as long as the project continues to exist.
- At this level, documentation plays a key role. Processes that

**Level 3: Defined** are related to project management and software development activities are documented, reviewed, standardized, and integrated with organizational processes. In other words, there is organizationwide acceptance of standard processes. Software development is carried out by following an approved process. Functionalities and the associated qualities are tracked. Cost and schedule are monitored to keep them under control. The KPAs at level 3 are as follows:
- Organization Process Focus: This means putting in place an organiza- tionwide role and responsibility to ensure that activities concerning process improvement are in fact followed.
- Organization Process Definition: Certain practices are useful irrespective of projects. Thus, it is important to identify and document those practices.
- Training Program: Individuals need to be trained on an on-going basis to make them knowledgeable in application domains and new developments in software techniques and tools. Training is expected to make them effective and efficient.
- Integrated Software Management: This means integrating an organiza- tion's software engineering and management activities into a common, defined process. Integration is based on commercial and technological needs of individual projects.

<!-- p.584 -->
- MATURITY MODELS
- Software Product Engineering: This means following a defined process in a consistent manner by integrating the technical activities to produce soft- ware with desired attributes. The activities include requirements elicitation, functional design, detailed design, coding, and testing.
- Intergroup Coordination: This means that a software development group coordinates with other groups, such as customers, the marketing group, the and software quality assurance (SQA) group, to understand their needs and expectations.
- Peer Review: Work products, such as requirements, design, and code, are reviewed by peers to find defects at an early stage. Peer reviews can be performed by means of inspection and walkthrough.
- At this level, metrics play a key role. Metrics concerning

**Level 4: Managed** processes and products are collected and analyzed. Those metrics are used to gain quantitative insight into both process and product qualities. When the metrics show that limits are being exceeded, corrective actions are triggered. For example, if too many test cases fail during system testing, it is useful to start a process of root cause analysis to understand why so many tests are failing. The KPAs at level 4 are as follows:
- Quantitative Process Management: Process data indicate how well a pro- cess is performing. If a process does not perform as expected, the process is improved by considering the measured data.
- Software Quality Management: The quality attributes of products are measured in quantitative form to have a better insight into the processes and products. Improvements are incorporated into the processes, and their effectiveness is evaluated by measuring product quality attributes.
- At this level, organizations strive to improve their pro-

**Level 5: Optimizing** cesses on a continual basis. This is achieved in two steps: (i) Observe the effects of processes, by measuring a few key metrics, on the quality, cost, and lead time of software products and (ii) effect changes to the processes by introducing new techniques, methods, tools, and strategies. The following are the KPAs at level 5:
- Defect Prevention: This means analyzing the root causes of different classes of defects and taking preventive measures to ensure that similar defects do not recur.
- Technology Change Management: This means identifying useful tech- niques, tools, and methodologies and gradually introducing those into soft- ware processes. The key idea is to take advantage of new developments in technologies.
- Process Change Management: This means improving an organization's processes to have a positive impact on quality, productivity, and develop- ment time.

<!-- p.585 -->
- 18.2 CAPABILITY MATURITY MODEL

#### Common Features of Key Practices
The key practices in every KPA are organized into five categories called common features as explained in the following. Common features are attributes of key practices that indicate whether the implementation or institutionalization of a KPA is effective, repeatable, and lasting.
- Commitment to Perform: An organization must show in action—not merely in words—that it is committed to process improvement. Upper management actions, such as establishing organizational policies and allo- cating resources to process improvement activities, give evidence that an organization is committed to perform in a better way. For example, man- agement can formulate a policy to use established and enduring processes.
- Ability to Perform: The ability of an organization to realize a process in a competent manner is determined by the organization's structure, resources, and people to execute the process. Availability of adequately trained per- sonnel and their attitude to change have a positive impact on their ability to perform.
- Activities Performed: These describe what needs to be implemented to establish the capability of a process. They include the roles and procedures required to realize KPAs. Typical activities performed to realize KPAs are making plans, executing the plans, tracking the work, and taking corrective actions to ensure that work stays close to the plan.
- Measurement and Analysis: Measurement is key to knowing the current status and effectiveness of a process. Measurement involves gathering data that can reveal the progress and effectiveness of processes. The gathered data must be analyzed to have an insight into the processes. Measurement and analysis must be performed to be able to take corrective actions.
- Verifying Implementation: After having policies and processes in place, it is necessary that activities be performed by complying with the stan- dard process. Compliance with the standard process can be checked by performing frequent audits and reviews.

#### Application of CMM
For an organization to be at a certain level of maturity, all the goals of all the KPAs at that level—and all preceding levels too—must be satisfied. For example, for an organization to be at level 2, all six KPAs associated with level 2 must be satisfied.
For an organization to be at level 3, the organization must meet all six KPAs associated with level 2 and all seven KPAs associated with level 3. The SEI provides two methodologies to evaluate the current capabilities of organizations: internal assessments and external evaluations. The SEI developed the capability maturity model–based assessment internal process improvement (CBA-IPI) to assist organizations for self-assessment. The CBA-IPI uses the CMM as a reference model to evaluate the process capability of organizations by identifying what KPAs are being satisfied and what need to be improved.

<!-- p.586 -->
- MATURITY MODELS
- The SEI developed the CMM appraisal framework (CAF) to provide a mechanism for formal evaluation of organizations. The CAF describes the requirements and guidelines to be used by external assessors in designing CAF-compliant evaluation methods.

#### Capability Maturity Model Integration (CMMI)
After the development and successful application of the CMM in the software area, which is known as software CMM (CMM-SW), CMMs in other areas were developed as well.
- The CMM for software, known as CMM-SW, was first released in 1991 as CMM-SW version 1.0, followed by CMM-SW version 1.1 in 1993. After its first release, many software organizations used it for self and external evaluations.
The success of CMM-SW led to the development of CMM in other areas. Thus, the concept of CMM is not software specific. In order to appreciate the wide applicability of CMM, we remind the reader of the following: A CMM is a reference model of mature practices in a specific discipline used to apprise and improve a group's capability to perform that discipline. To name a few, there are several
CMMs as follows:
- Software CMM
- Systems engineering CMM
- Integrated product development CMM
- Electronic industry alliance 731 CMM
- Software acquisition CMM
- People CMM
- Supplier source CMM
- It is apparent from the above examples of the CMM that they are likely to have different characteristics. The CMMs differ in three ways, namely, discipline, structure, and definition of maturity. First, different CMMs are applied to different disciplines, such as software development, system engineering, software acquisition, and people. Second, improvements can be made continuously or in distinct stages. Finally, the definition of maturity is dependent upon the entity under consideration. It is obvious that people and software acquisition mature in different ways, and their maturity is defined in different ways.
- As more than one CMM was applied in an organization, a number of problems surfaced because of the following reasons:
- Different models have different structures, different ways of measuring maturity, and different terms.
- It was difficult to integrate the different CMMs to achieve the common organizational goal which is to produce low-cost, high-quality products within schedule.
- It was difficult to use many models in supplier selection and subcontracting.

<!-- p.587 -->
- 18.3 TEST PROCESS IMPROVEMENT
Therefore, a pressing need was felt to have a unified view of process improvement throughout an organization. Thus, evolved the idea of CMMI. The CMMI includes information from the following models:
- Capability maturity model for software (CMM-SW)
- Integrated product development capability maturity model (IPD-CMM)
- Capability maturity model for systems engineering (CMM-SE)
- Capability maturity model for supplier sourcing (CMM-SS)
The usefulness of the CMMI is readily recognized by considering the following facts. First, today's complex software systems are often built by using some subsystems developed by other parties. For example, a security module may be purchased from another vendor. Similarly, a communication module may be obtained from a vendor specializing in communication systems. There is a need for evaluating the maturity of the suppliers. Second, large systems often contain a number of diverse components, such as databases, communications, security, and real-time processing. Coexistence and interoperability of the diverse systems, which might have been developed by different vendors, are paramount to the successful operation of larger systems. Consequently, it is important to evaluate the maturity level of an integrated product development process. Third, in general, complex software systems often need to run on specialized execution platforms. For example, Internet routing software runs on specialized hardware and a specialized operating system, rather than the commonly used hardware platforms and operating systems. Those kinds of software need to be developed in the right system context.

#### TEST PROCESS IMPROVEMENT
A test process is a certain way of performing activities related to defect detection.
Some typically desired test activities in software development are as follows:
- Identifying test goals
- Preparing a test plan
- Identifying different kinds of tests
- Hiring test personnel
- Designing test cases
- Setting up test benches
- Procuring test tools
- Assigning test cases to test engineers
- Prioritizing test cases for execution
- Organizing the execution of test cases into multiple test cycles
- Preparing a schedule for executing test cases
- Executing test cases
- Reporting defects

<!-- p.588 -->
- MATURITY MODELS
- Tracking defects while resolving them
- Measuring the progress of testing
- Measuring the quality attributes of the software under test
- Evaluating the effectiveness of a test process
- Identifying steps to improve the effectiveness of test activities
- Identifying steps to reduce the cost of testing
- The nature of activities in a test process is wide ranging. On the one hand, a test activity can be a simple, straightforward activity such as reporting defects.
On the other hand, prioritizing test cases for execution is a nontrivial task. A more complex task is to organize test execution into a few testing cycles by considering all test cases, or a subset thereof, in each test cycle. Similarly, identifying steps to improve the effectiveness of test activities is a nontrivial task.
- Now we present a simple example of a test process for system-level testing.
This test process is presented in the following steps:
- Categorize the features of a system into k categories.
- Design N i number of test cases for feature category i for 1 ≤i ≤k. The number N i of test cases is denoted by the set T i.
- Run T 1 ∪· · · ∪T k to detect defects.
- Run T 1 ∪· · · ∪T k after each defect fix until no more defects are found or it is time to release the system.
One can easily identify a number of deficiencies in the above test process as follows:
- Test tools have not been used.
- Test cases have not been prioritized.
- The entire test suite has been executed in each test cycle, rather than its selected subsets in the later test cycles.
Therefore, it is important to improve test processes, and it is advantageous to follow a defined model for their improvement. The idea of improving test processes by following a model, namely the TPI model, was first studied by Tim Koomen and
Martin Pol. They have extensively discussed the TPI model in a well-written book
[4]. A test process needs to be improved for three reasons as explained in the following:
- Quality: A better test process should give more insight into the quality characteristics of a system being tested. For example, after running all the test cases twice, we should have a good idea about the reliability level of the system. Here, the intention is not to have a better quality product—though that is always desirable. Rather, the intention is to have an improved test process that gives us better insight into the quality of the system being tested.
- Lead Time: A better test process saves testing time, and thereby gives more time to other areas of system development. For example, one can use

<!-- p.589 -->
- 18.3 TEST PROCESS IMPROVEMENT the idea of prioritizing the execution of test cases so that difficult-to-fix defects are detected as early as possible. Early detection of difficult-to-fix defects gives more time to the developers to address those defects, thereby shortening the development time.
- Cost: A better test process is expected to be carried out with a lower cost and thereby reduces the overall cost of system development. For example, one can judiciously select a subset of the test cases, rather than the entire test suite, for regression testing toward the closing stage of system-level testing during development. By carefully choosing a subset of the test suite, we can reduce the cost of system testing without compromising its effectiveness. Test cases can have a positive impact on development cost by influencing the processes of requirements gathering and software design. For example, while gathering software requirements we can ask the following questions:
- 1. Are the requirements directly testable?
- 2. If some requirements are not directly testable, can some other requirements be incorporated so that the original requirements are easily testable?
- Therefore, by considering the testability of requirements, it is possible to reduce the development cost. If a requirement is not testable, it is better to identify those requirements and discuss them with the customers early in the development phase. Essentially, what is being done is validation of requirements with test cases much before those requirements become a part of a design—or even a contract between a development organization and a customer.
- It is apparent that a better test process gives us more insight into the quality attributes of a system, and it contributes to the development of software products at a lower cost in less time. An intuitive approach to improving a test process is as follows:
Step 1.

**Determine Area for Improvement:**
- We identify an area of testing where we would like to see immediate improvements. For guidelines, we look at the three major areas for improvement, namely, quality, time, and cost, and focus on one precise aspect. Suppose that we want to have a good idea about the performance quality of the system as early as possible.
Step 2.

**Evaluate Current State of Test Process:**
- It is important to know where we stand with respect to the chosen area for improvement. This is because it is likely to influence where we go next and how to achieve that.
- Referring to the example of having a good idea about the performance of the system as early as possible, we evaluate when the current test process lets us know about the system performance. Such an evaluation can be done by identifying the time when performance-related test cases are executed. If such test cases are executed toward the closing phase of system testing, there is a possibility that such tests are performed earlier.

<!-- p.590 -->
- MATURITY MODELS
Step 3.

**Identify Next Desired State and Means:**
- Once we know the current state of the testing process with respect to the desired area for improve- ment, we are in a better position to evaluate the extent of possible improvement. One must carefully identify the amount of improvement to be seen. Too much improvement in one state may require signifi- cant changes in the test process. Therefore, incremental improvements are preferred. Sometimes, a certain improvement may call for improve- ments in other, unselected areas. The type and extent of improvements one wants to effect must be carefully selected. For example, one can evaluate the performance of a system under different execution environ- ments, such as a lightly loaded system, moderately loaded system, and heavily loaded system. Therefore, if we are interested in the early perfor- mance information in a lightly loaded environment, we can prioritize the performance-related tests to be executed before performing load tests. In the above example, prioritization of test execution is an example of the means necessary to effect an improvement.
Step 4.

**Implement Necessary Changes to Process:**
- Improvements, as identi- fied above, are effected in the test process in a planned manner. Then, the effectiveness of the new test process is evaluated to verify whether or not the desired results have been obtained.
Though the steps of the above test process improvement model appear to be straightforward, their implementation is not. The steps, especially the second and third, are too general, and therefore it is difficult to achieve an agreement among test engineers. Consequently, there is a need for a reference model that can serve as a basis for test improvement. The TPI model of Koomen and Pol encourages and supports gradual improvement in a test process step by step. Too many changes in a test process may not be successful for two reasons. First, too many changes are likely to call for too much resources, which may not be available in one state.
Second, people generally resist too many changes being effected at one time.
- An important concept revealed in the intuitive test process improvement model of Section 18.3 is the idea of evaluating the current status of a test process.
The current status of a test process is evaluated from different viewpoints, known as key areas —and 20 key areas have been identified. For example, use of test tools is a key area in a test process. Similarly, use of metrics is another key area. The status of a test process with respect to a key area is represented in terms of one of four levels of maturity—A, B, C, and D. The maturity level of a test process with respect to a key area ascends from A to D. In the following, we briefly describe the 20 key areas:
- 1. Test Strategy: A test process needs to detect critical defects early in the testing process. This, for example, can be achieved by prioritizing the execution of test cases. The test strategy needs to find defects at a lower cost. The test strategy should allow us to accurately map requirements with test cases for traceability purpose.

<!-- p.591 -->
- 18.3 TEST PROCESS IMPROVEMENT
- 2. Life-Cycle Model: A test process can be a complex one involving many smallers activities and many persons and lasting for several months.
- Therefore, for micromanagement purposes, a test process can be viewed as having a clearly defined life cycle with distinct phases, such as planning, preparation, and execution. Each phase is characterized by a set of activities. For example, scheduling and cost estimation are planning activities. Similarly, designing test cases and setting up test benches are preparation activities. Each activity needs to have a clear structure in the form of objective, input, assumptions, process, output, constraints, dependencies, and tool support. A life-cycle model allows us to have a repeatable, and hence predictable, test process. Repeatability is a key benefit of a life-cycle model.
- 3. Moment of Involvement: Actual execution of test cases cannot start until code is written. However, the testing process can begin at any moment.
- For example, ideally, planning for testing should begin concurrently with requirements elicitation. This will allow us to verify the testability of each requirement. Sooner and closer interactions between developers and
- SQA personnel lead to better understanding of testing needs in terms of resources and challenges.
- 4. Planning and Estimating: Planning involves identifying and scheduling the activities to be performed, identifying the constraints, and identifying the resources. To prepare for the planned activities, it is important to be able to accurately estimate the quantity of resources needed. In the absence of a good plan and estimation, a project may run out of time and overrun budget. Thus, a test project needs to be carefully planned and its cost accurately estimated as early as possible.
- 5. Test Specification Technique: A test specification technique is one that allows us to derive test cases from an information source, such as the requirement specification of a system, design documents of a system, and source code of a system. Since there are multiple information sources of a software system, there is a need to identify multiple test specification techniques. Analysis of a test specification technique will tell us what kinds of test cases it will derive. In other words, by studying a test specification technique we will have a better insight into the quality and coverage of testing.
- 6. Static Test Technique: In a broad sense, there are two kinds of testing activities: static and dynamic. Dynamic testing involves actual execution of code, whereas static testing involves a variety of reviews, such as requirement verification, design review, and code review. The two forms of testing have their own advantages and limitations. However, what is clear is that there is a need for both forms of testing to be performed for the overall testing to be effective and inexpensive.
- 7. Metrics: It is well known that numbers give us a better insight into things—processes and products. The concept of measurement, represented

<!-- p.592 -->
- MATURITY MODELS in the form of metrics, allows us to quantify the qualitative attributes of processes and products. One can easily identify a few quality attributes of a test process, such as productivity in test design, rate of test execution, rate of defect reporting, rate of defect fixing, and number of defects yet to be fixed. Test metrics allow us to track the progress of testing and help us get a handle on the quality level of the system under test. Metrics are also useful in evaluating the effect of process changes.
- 8. Test Tools: Tools can be used in a number of test-related activities as follows: test case generation, automatic test execution, and defect tracking.
- Test tools have the potential of reducing test design time and test execution time. Test tools can help in running more tests, thereby achieving more extensive testing. Tracking defects through a tool helps us in making the activity less error prone. Finally, tools make the testing tasks less monotonous for test engineers.
- 9. Test Environment: Ideally, system-level testing should be carried out in the system's operational environment. However, sometimes it is very expensive, or impractical, to set up an operational environment in a test laboratory. Therefore, test environments as close to reality as possible are realized in a test laboratory. Components of a test environment include hardware, software, communication equipments, and tools and techniques to emulate the interaction of the system under test with the outside world.
- For example, actual interaction with the outside world can be emulated by using a traffic generator. Different test environments are needed to perform different categories of testing. For example, we need one environment for performance testing and another environment for security testing. A test environment should accurately reflect the objective of testing. Without careful design of test environments, we will not be able to measure the quality attributes of a system under test. Moreover, if test environments significantly differ from operational environments, it is likely that a large number of new failures are observed during operation. Thus, test environ- ments have a great impact on the delivered quality, cost, and timeliness of testing.
- 10. Office Environment: A well-organized office and timely available resources have a positive impact on test engineers. An office organization includes such elementary things as comfortable rooms, desks, chairs, and so on. A friendly work environment coupled with good human resource policies contributes to employee satisfaction. Satisfied test engineers in a good mood are likely to be more productive.
- 11. Commitment and Motivation: In a test project, several kinds of people are involved, namely, managers, test engineers, and technicians. Managers need to understand the importance of the task on hand and motivate others by providing them with training and resources. Test engineers are the people who design and execute test cases. Technicians provide support services. Even if software testing is not their preferred job, they need to be fully committed to their work. If test engineers stay in their position

<!-- p.593 -->
- 18.3 TEST PROCESS IMPROVEMENT in the company for a very short time, one can argue that they were not fully committed to testing.
- 12. Test Functions and Training: A test group needs to be composed of people with different kinds of expertise and training. Some people have manage- ment expertise, some are experts in the subject area of the system under test, and some are experts in testing. The test engineers need to have dif- ferent expertise as well. For example, some test engineers are experts in performance test, some are experts in security test, some are experts in load test, and so on. If there is no right mix of people in a test group, some of them may be trained in some areas. Good interpersonal skills are also required for someone to be a successful test engineer.
- 13. Scope of Methodology: The core of a test process is the concept of a methodology comprising activities, procedures, techniques, regulations, and so on. Ideally, an organization uses one methodology but adapts it to different projects depending upon the special needs of the project.
- For example, one project may contain a large component of real-time processing, whereas another project contains a large component of the graphical user interface. The differences in project characteristics may require an organization to put different emphasis on test generation and execution techniques. But, essentially, the two projects can be adaptations of a generic methodology. The generic methodology should be flexible enough to lend itself to easy adaptation. On the other hand, it is highly undesirable to devise a new methodology for each new test project.
- 14. Communication: A test group communicates within itself and with the outside groups, namely, the developers, the marketing group, and the customers. Good internal communication is essential to working as a cohe- sive group with opportunity to keep oneself abreast of the happenings in the group. Communication with customers allows the test group to learn about customer expectations. Communication with developers is essential to understanding the design details of the system. The marketing group, by communicating with the test group, keeps track of the progress of system testing and the current quality level of the system under test.
- 15. Reporting: There are different kinds of reporting activities, such as inter- nal reporting and external reporting, involved in a test process. Reporting defects is an internal activity. The quality of the system under test must be reported to the customers. Reporting to customers falls under external reporting. By giving useful reports to customers, it is possible to build a good relationship with them.
- 16. Defect Management: Test engineers report defects to be fixed by devel- opers. However, the state of a defect is more complex than a fixed- or-not-fixed scenario. For example, a reported defect must be analyzed to understand if it is indeed a defect or a misunderstanding of the test engineers. A true defect is to be taken up for fixing by one or more devel- opers. Therefore, a defect may stay in the open state for many weeks. Once

<!-- p.594 -->
- MATURITY MODELS a defect is claimed to be fixed, test engineers must verify that the defect has indeed been fixed. Thus, it is helpful to follow a life-cycle model to manage defects. By managing defects by using a life-cycle model, we can easily identify the state and progress of testing as well as the quality level of the system under test.
- 17. Testware Management: The products developed during software devel- opment are used while testing a system. Such products are requirements specification, functional design specification, source code, a test plan, and a test suite. Since revisions are made to those entities on a need basis, it is possible that several versions of a product exist at the time of system testing. Therefore, the right version of each product should be used for efficient and effective testing. This can be achieved through proper use of testware management tools.
- 18. Test Process Management: Test processes are highly visible because everyone, including developers, marketing managers, and customers, is interested in knowing the progress of testing and the present quality level of the system and its trend. System testing occurs so close to the planned delivery date of the product that it attracts additional attention from all.
- Therefore, to be able to stick to the schedule and remain within budget, proven practices in management should be followed. An example of managing a test process in a defined manner is as follows: (i) Prepare a plan for the process, (ii) verify the plan, (iii) execute the plan, (iv) track the progress, and (v) take corrective and preventive measures.
- 19. Evaluation: Testing is just one aspect of quality assurance. The quality of an entire system can be improved by evaluating the quality of all the products, apart from source code, built during development. For example, it is useful to evaluate requirements and design documents, user manu- als, and the different tools used in system development, including testing tools. The concept of test-related evaluation can be applied throughout the development process. By evaluating other products before carrying out execution-based testing, an organization can reduce the cost of soft- ware development. This is because evaluation of intermediate products allows for early detection of defects.
- 20. Low-Level Testing: The test processes in an organization cannot focus on system-level testing alone. Before an entire system is subject to the rig- ors of system-level testing, much testing, in the form of unit level and integration level, needs to be carried out by individual programmers and integration test engineers, respectively. Without a strong belief in unit test- ing and integration testing, it is merely a consequence that system-level testing will fall apart; that is, no meaningful system testing can be per- formed if basic things fail to work. The efficacy of low-level testing, namely, unit and integration testing, is derived from the fact that defects are detected and fixed much early in the development phase.

<!-- p.595 -->
- 18.3 TEST PROCESS IMPROVEMENT
- A test process is evaluated with respect to the

**Levels of Maturity of Key Areas**
20 key areas explained above. Specifically, one is interested in knowing to what extent a certain key area has matured. All the key areas may not mature to the same extent because of the fact that an organization might not put an equal amount of emphasis on all. The maturity levels of the key areas are denoted by A, B, C, and
D, where A represents the lowest level of maturity and D the highest level. The maturity of a key area increases as we move from A to B, B to C, and so on. Each level is better than its predecessor in one or more ways from the group of three desired parameters: quality, time, and money. Our intention to seek improvements in quality, time, and money (cost) is consistent with the previous discussion of the need to improve a test process in Section 18.3.
- For a key area to reach a certain level, the key area must meet the requirements, called check points, associated with that level and all the levels below it for that key area. For example, a test process pegged at level C must meet all the requirements for levels A, B, and C. If a test process does not meet the requirements of level A, the process stays at an initial level below A. The requirements for each key area to reach a certain maturity level are given in Table 18.1. By analyzing Table 18.1, we make the following observations:
- All key areas do not have four maturity levels. For example, the key area test specification technique has two levels of maturity, namely, A and B, and B is the highest maturity level for this key area. For the key area test specification techniques, the two distinct requirements of importance are informal techniques and formal techniques, in that order. If test cases are never put in writing, then the maturity of test specification techniques remains at the initial level, which is below A. The number of maturity levels is determined by all the requirements a key area is expected to meet and how conveniently we can group those requirements in increasing order of strength so that progress from one group to the next results in a distinct improvement and a better test process. If there are not many requirements for a key area to meet, there is no need to have four levels of maturity.
- The highest maturity level of a key area need not be D. In the key area test specification techniques, the highest maturity level is B.
- There exist dependencies between maturity levels of key areas. In the given context, dependency means that for one key area to reach a certain level of maturity, some other key areas must have reached certain maturity levels.
- Now let us consider an example as follows. For the key area evaluation to be at level A, it is important that test specification techniques, communica- tion, and defect management are at B. Thus, the maturity levels of all key areas do not improve in lock steps. The idea of maturity dependency calls for improvement in maturity levels of key areas in a prioritized manner.
- For example, we first raise the maturity level of defect management to
- B before we initiate a process to elevate the maturity level of key area evaluation to level A.
- Based on the ideas of dependencies and prioritization, a test maturity matrix, as shown in Table 18.2, is constructed. The test maturity matrix

<!-- p.596 --> test and evaluation levels
- Organization metrics (more
- Combined strategy for all than one system)
- Level D
- Project initiation
- Extensive automation of
- Formal internal quality
- Combined strategy for high-level tests plus
- Start of requirements
- Environment on call low-level tests or the test process
- Level C
- Test engineering
- System metrics evaluation assurance definition technical, and functional specification, execution, estimating and planning
- Statistically substantiated
- Project metrics (process)
- Testing in most suitable support, management
- Execution and analysis
- Combined strategy for project organization
- Planning preparation,
- (Formal) methodical,
- Testing integrated in
- Formal techniques and completion high-level tests
- Start of test basis
- Level B environment
- Checklists tools
- Adequate and timely office
Requirements for Different Maturity Levels
- Planning and control tools
- Assignment of budget and
- Project metrics (product)
- Test manager and testers
- Completion of test basis
- Substantiated estimating
- Managed and controlled
- Planning, specification,
- Inspection of test basis
- Informal techniques test environment
- Strategy for single
- Level A high-level test and planning environment execution time
- Test specification technique
- Test functions and training
- Estimating and planning
- Moment of involvement
- Static test techniques
- Office environment
- Test environment
- Commitment and
- Life-cycle model motivation
- Test strategy
TABLE 18.1
- Test tools
- Key area
- Metrics

<!-- p.596 -->

<!-- p.597 -->
- Recommendations have a improvement character requirements to test
- Traceability system software process
- Level D cases
- Project defect management
- Monitoring and adjusting
- Organization optimizing, organization about the
- Low-level test strategy
- Communication within within organization recommendations, substantiated with quality of the test
- Reusable testware
- R&D activities
- Level C process
- Risks and metrics milestones), defects with
- (defects, change control) test basis and test object and products), activities
- External management of
- Progress (status of tests
- Project communication
- White-box techniques
- Organization generic
- Planning, execution, management with flexible reporting
- Evaluation strategy monitoring, and
- (costs and time,
- Level B
- Extensive defect adjusting priorities facilities
- Internal defect management
- (planning, specification,
- Low-level test life cycle
- Internal communication
- Planning and execution
- Evaluation techniques and execution)
- Level A
- Internal testware
- Project specific management
- Defects
- Source: From ref 4. © 1999 Pearson Education.
(Continued)
- Test process management
- Scope of methodology
- Testware management
- Defect management
- Low-level testing
- Communication
TABLE 18.1
- Evaluation
- Reporting
- Key area

<!-- p.598 -->
- MATURITY MODELS
TABLE 18.2
- Test Maturity Matrix
- Scale
- Controlled
- Efficient
- Optimizing
Key area
Test strategy
- A
- B
- C
- D
Life-cycle model
- A
- B
Moment of involvement
- A
- B
- C
- D
Estimating and planning
- A
- B
Test specification techniques
- A
- B
Static test techniques
- A
- B
Metrics
- A
- B
- C
- D
Test tools
- A
- B
- C
Test environment
- A
- B
- C
Office environment
- A
Commitment and motivation
- A
- B
- C
Test functions and training
- A
- B
- C
Scope of methodology
- A
- B
- C
Communication
- A
- B
- C
Reporting
- A
- B
- C
- D
Defect management
- A
- B
- C
Testware management
- A
- B
- C
- D
Test process management
- A
- B
- C
Evaluation
- A
- B
Low-level testing
- A
- B
- C
Source: From ref. 4. © 1999 Pearson Education.
- shows that the overall maturity of a test process can be represented on a scale of 1–13. In the following, we classify the 13 scales of maturity of a test process into three distinct qualitative segments.
- The 13 scales of maturity shown in

**Maturity Levels of Test Processes**
Table 18.2 are divided into three qualitative groups, namely, controlled, efficient, and optimizing, as discussed below:
- Controlled: The group of scales 1–5 is labeled as controlled. A test pro- cess executed in a controlled manner means that all component activities are planned, and those are executed in phases according to a planned strat- egy. In this group some key areas have achieved maturity level B, whereas the rest have achieved maturity level A.
- Efficient: After having established mechanisms to execute the component activities of a test process in a controlled manner (scales 1–5), more effort needs to be made to achieve efficiency in testing. The maturity levels of key areas falling on scales 6–10 emphasize efficiency. In this group of

<!-- p.599 -->
- 18.3 TEST PROCESS IMPROVEMENT scales, all the key areas, except evaluation, are raised to at least level B with some being at C. For example, the key area moment of involvement is improved to levels B and C in the efficient group. A level C maturity of moment of involvement means involving a test process at the requirements definition phase. Such early thinking about testing of requirements allows the SQA team to design test cases that require less rework cost. By having the key area static testing techniques mature to level B, the cost of testing can be reduced by employing requirements reviews, design reviews, and code reviews.
- Optimizing:
- The three test process levels 11–13 fall in the optimizing group. In this group, all the key areas have reached their respective highest maturity levels. Optimizing a test process means performing testing tasks in the best possible manner from the standpoints of quality, time, and cost.
- As time passes, new techniques and tools may be available to solve testing problems. Therefore, a test process must evolve continuously to be able to take advantage of new technologies and tools. Organizations may apply the lessons learned from their past projects in order to do things to achieve better results in quality, while spending less money and less time on testing.
- In the following, we explain how to apply the TPI

**Applying the TPI Model** model to improve a test process.
- Analyze the current test process, using Table 18.1, in terms of the 20 key areas and give each key area a rating—A, B, C, or D—as applicable, depending on the maturity level of the key areas.
- Evaluate the current scale, between 1 and 13, of the test process by com- paring the current status of the test process with the standard test maturity matrix of Table 18.2.
- Identify the goal of the organization in terms of the next scale, between
- 1 and 13, to be achieved by the organization. It is evident from the test maturity matrix in Table 18.2 that, in order to move from one scale to the next, one does not have to seek improvements in all key areas. For example, if we want to move from scale 5 to 6, we need improvements in key areas test strategy (A to B), moment of involvement (A to B), static test techniques (A to B), test function and training (A to B), reporting (B to C), evaluation ("initial" to A), and low-level testing (A to B). The other key areas remain at their current levels of maturity—these key areas need not improve to higher maturity levels because their impacts may not be useful at the test process scale 6. For example, too much detailed information concerning test metrics need not be collected if the test process is not going to use them, say, for optimization purpose, at scale 6.
- Finally, actions need to be taken to improve the key areas identified in the preceding step. Once again, Table 18.1 is used to identify the action items.

<!-- p.600 -->
- MATURITY MODELS

#### TESTING MATURITY MODEL
Similar to the concept of evaluating and improving software development processes, there is a need for a framework to assess and improve testing processes. Continuous improvement of testing processes is an ideal goal of organizations, and evaluation plays a key role in process improvement. This is because an organization must know its present level of maturity before it takes actions to move to the next level.
Ilene Burnstein and her colleagues at the Illinois Institute of Technology pioneered the concept of the TMM to help organizations evaluate and improve their testing processes [5, 6].
- The TMM describes an evolutionary path of test process maturity in five levels, or stages, as illustrated in Figure 18.3. The TMM gives guidance concerning how to improve a test process. Each stage is characterized by the concepts of
- Level 5:
- Optimization/defect prevention and quality control
- Test process optimization
- Quality control
- Application of process data for defect prevention
- Level 4: Management and measurement
- Software quality evaluation
- Establish a test measurement program
- Establish an organizationwide review program
- Level 3: Integration
- Control and monitor the testing process
- Integrate testing into the software life cycle
- Establish a technical training program
- Establish a software test organization
- Level 2: Phase definition
- Institutionalize basic testing techniques and methods
- Initiate a test planning process
- Develop testing and debugging goals
- Level 1: Initial
- Five-level structure of TMM. (From ref. 5. © 2003 Springer.)
Figure 18.3

<!-- p.601 -->
- 18.4 TESTING MATURITY MODEL maturity goals, supporting maturity goals, and activities, tasks, and responsibilities (ATRs), as explained in the following:
- Maturity Goals: Each maturity level, except level 1, contains certain maturity goals. For an organization to achieve a certain level of matu- rity, the corresponding maturity goals must be met by the organization.
- The maturity goals are specified in terms of testing improvement goals.
- Maturity Subgoals: Maturity goals are supported by maturity subgoals. To achieve a maturity goal, it may be necessary to meet several, fine-grained subgoals.
- Activities, Tasks, and Responsibilities: Maturity subgoals are achieved by means of ATRs that address issues concerning implementation of activ- ities and tasks. ATRs also address how an organization can adapt its practices so that it can move in-line with the TMM model, that is, move from one level to the next. ATRs are further refined into "views," known as critical views, from the perspectives of three different groups of people:
managers, developers and test engineers, and customers (users/clients).
The maturity goals associated with the five levels of the TMM model will be explained in the following.
- No maturity goals are specified at this level. The TMM level 1 is

**Level 1. Initial** called the initial level. For an organization to be at level 1, nothing special needs to be done. Level 1 represents a scenario where testing is not performed in a planned manner. Testing begins after code is written. At this level, an organization often performs testing to demonstrate that the system works. No serious effort is made to track the progress of testing and the quality level of a product. Test cases are designed and executed in an ad hoc manner. Testing resources, such as trained testers, testing tools, and test environments, are not available. In summary, testing is not viewed as a critical, distinct phase in software development.
- At level 2, the maturity goals are as follows:

**Level 2. Phase Definition**
- Develop testing and debugging goals.
- Initiate a test planning process.
- Institutionalize basic testing techniques and methods.
- Separation of testing from
- (i) Develop Testing and Debugging Goals debugging is an important growth in the maturity of a testing process. Unit testing and debugging may have some common features such as those being performed by individual programmers. However, their separation becomes more evident when we consider higher levels of testing, for example, integration testing, system-level testing, and acceptance testing. As we move away from unit-level testing to system-level testing, for example, test engineers are more interested in examining the higher level features of the system, and they do not focus on code-level details. On the other hand, debugging is primarily a code-level activity

<!-- p.602 -->
- MATURITY MODELS that is initiated after a defect is detected in the software. The very nature of debugging dictates that it cannot be performed in a planned manner, except for getting ready to use tools in debugging.
- Testing encompasses activities that can be carefully planned and executed.
Responsibilities for testing and debugging must be properly assigned. Assigning responsibility for debugging is easier—the developer who writes the code for a unit or maintains it is in charge, by default, of debugging the unit. Similarly, assignment of responsibilities for unit testing is easy—the programmer of the unit performs unit testing. Assignment of responsibilities for integration testing, system testing, and acceptance testing is a nontrivial task because of the need for test personnel to possess different expertise. For example, some test personnel need to be experts in performance testing.
- Some concrete maturity subgoals that can support this goal are as follows:
- Organizations form committees on testing and debugging, and those com- mittees are supported with necessary funding.
- The committees develop and document testing goals. One example of a testing goal is to track a defect from its initial state of discovery to its final state of being fixed and verified.
- The committees develop and document debugging goals.
- The documented testing and debugging goals are widely used in the orga- nization from managers to developers and test engineers. All the people in the organization are aware of the testing and debugging goals and strive to achieve those goals.
- Planning is an indication of a certain
- (ii) Initiate a Test Planning Process level of maturity of any process. The exact extent of maturity depends upon the scope and execution of a plan. Test planning addresses the following:
- Identify Test Objectives: Identifying the objective of a test process is cen- tral to its success. Without explicit objectives it will be difficult to monitor and guide the progress of testing. Moreover, without explicit objectives it will be difficult to measure the amount of success achieved in testing. Two categories of objectives can be specified: software quality related and pro- cess related. One example of the former category of objectives is: Program units must pass all the unit-level tests before initiating integration tests.
- Another example of the software quality related objectives is: System-level test cases are grouped into functional test, reliability test, load test, security test, and so on.
- An example of a process-related objectives is: While system testing is in progress, the percentage of test cases passing should be monitored on a weekly basis. Another example is: System testing is reduced time by using multiple test beds.
- Analyze Risks:
- Factors that may adversely affect testing must be identi- fied. An example of a risk in testing is that much emphasis has been put

<!-- p.603 -->
- 18.4 TESTING MATURITY MODEL on the performance aspect of the system, but no test engineer is capable of designing and executing performance tests during system testing.
- Devise Strategies: Different kinds of strategies are involved in testing. For example, we can choose one among several integration testing strategies, such as top down, bottom up, and incremental, or a strategy that needs to be followed during the execution of system test cases as discussed in
- Section 12.7. In fact, every major testing activity requires a certain strategy to be followed.
- Develop Test Specifications:
- Individual test cases must be judiciously designed and documented. There must be an objective attached to the design of each test case. Next, a procedure outlining the steps of the test case is designed. Desired inputs and the expected outcomes corresponding to the test case are identified. The initial condition for executing each test case is also identified. Finally, a test case is properly documented for ease of use and accessibility.
- Allocate Resources: Resource allocation is an important task in any planned activity. A number of different kinds of resources are needed for software testing: test engineers with the right expertise, resources for setting up test environments, and resources for managing the testing process. In other words, for each test activity, personnel, funds, and time must be allocated.
The following concrete maturity subgoals can support the above goal at level 2:
- The organization assigns the task of test planning to a defined committee.
- The committee develops a framework for test planning.
- The committee develops a test plan template, and the template is well documented and made widely available.
- Proper tools are used to create and manage test plans.
- Provisions are put in place so that customer needs constitute a part of the test plan. In other words, customers are involved in the testing process.
- A number of basic testing
- (iii) Institutionalize Basic Testing and Methods techniques and methods are widely known in the industry. For example, unit-level testing can be carried out by focusing on the control flow and data flow aspects in a program unit, and a number of code coverage metrics are associated with those testing techniques. Coverage metrics associated with those techniques allow testers to quantify unit-level testing. Moreover, both white-box and black-box testing methods can be applied at the unit level. As testers move from a unit level to higher levels, such as integration and system levels, black-box testing becomes the norm as it is extremely difficult to apply white-box testing techniques to a large subsystem. One needs to apply one or more techniques to perform black-box testing: functional program testing, equivalence class partitioning, boundary value analysis, decision table, and error guessing. A requirement traceability matrix must be defined to maintain an association between requirements and test cases, that is,

<!-- p.604 -->
- MATURITY MODELS what test cases cover each requirement, and what requirement is covered by each test case. By monitoring what test cases have passed, one knows what requirements have been satisfied so far by the system under test. The above maturity goal can be supported by the following subgoals:
- An expert group is formed to study, evaluate, and recommend a set of basic testing techniques and methods. The group also recommends a few tools to support those testing techniques and methods.
- Management must establish policies to ensure that the recommended tech- niques and methods are practiced and tools are used throughout the orga- nization in a consistent manner.
- At level 3, as the name suggests, testing is fully integrated

**Level 3. Integration** with the development process right from the project planning. Testing is not limited to an activity that starts after coding is over. Neither is testing considered to be solely execution based. Rather, different kinds of test activities are performed throughout the life cycle of a system, and some of those test activities are performed without executing code. At level 3, an organization creates a separate test group consisting of test specialists and test managers, their own resources, and a schedule to be able to inject a sense of quality into software products from project conception. For example, at the time of requirements specification, the test group can influence the process of requirements gathering by (i) confirming that all the requirements are testable and (ii) including their own requirements so that customer requirements are testable. The independent test group evaluates the system from the customer's perspective by directly interacting with the customers and incorporating their views into the test design process. By running independently, the test group focuses on quality-related matters, such as institutionalizing testing techniques and methods, evaluating testing tools, evaluating the testability of requirements, hiring and training test engineers by considering project needs, and defining test metrics.
In other words, their objective is to perform test activities so that higher quality software is produced at lower cost and in a short time. The maturity goals at level 3 are as follows:
- Establish a software test group.
- Establish a technical training program.
- Integrate testing into the software life cycle.
- Control and monitor the testing process.
- Software testing is a highly specialized
- (i) Establish Software Test Group task at par with capturing requirements and designing a system. It has been widely recognized that testing activities must be initiated as soon as the planning for a project begins. Therefore, an independent test group must exist to carry out testing without any influence from the developers. The advantages of having an independent test group are as follows:
- The independent test group can develop the desired expertise in testing by hiring the right people and providing training to its members.

<!-- p.605 -->
- 18.4 TESTING MATURITY MODEL
- The test group can have a positive impact on software quality by having its members participate in the meetings for requirements review in the require- ments gathering phase of the software life cycle. The members from the test group ensure that the requirements are testable. Ensuring the testability of a requirement is important because without a concrete procedure to ver- ify that a software system possesses a certain requirement, the organization cannot convince the customers that their needs are fulfilled.
- Testing involves a variety of specialized tasks, such as test planning, test design, test execution, test scheduling, following test-related standards, gathering and monitoring test metrics, maintaining test cases, and track- ing defects. Therefore, scheduling those tasks and procuring the required resources are vital to the completion of system testing on time.
- The quality of a software product is independently evaluated without any interference from the development group. This independence is central to avoiding any intentional or unintentional bias that the developers may have toward their product.
- Customers feel much more confident about a product if it has been tested and evaluated by a test group which is independent of the development group.
Therefore, testing must be performed by an independent test group. Maturity subgoals which support the above goals are as follows:
- An organizationwide test group is formed with leadership, strong support, and funding from the management. The test group must be vested with authority to influence the quality of software products so that formation of the test group is not rendered as a mere exercise.
- The test group must be involved in all stages of the software development, and roles and responsibilities must be assigned to individual group members in appropriate phases of software development.
- Trained and motivated test engineers are assigned to the test group.
- The test group in an organization must communicate with the customers to get a feel for their needs so that testing can be carried out to meet the expectations of the customers.
- A technical training program is
- (ii) Establish Technical Training Program essential to maintaining a group ofqualified and skilled staff for testing. Organizations tend to hire not so skilled staff for testing jobs because of general unavailability of sufficiently qualified test personnel in the industry. Therefore, organizations must make a sustained effort to train test personnel in the concept of quality, test planning, testing methods and techniques, standards, and testing tools.
Test engineers learn the concepts and processes of various kinds of reviews, such as design review and code review, which are discussed in Chapter 3.
- In contrast to level 2, where
- (iii) Integrate Testing into Software Life Cycle testing is initiated as a distinct activity after coding is over, at level 3 testing is fully

<!-- p.606 -->
- MATURITY MODELS integrated with a software development life cycle at the start of project planning.
Therefore, test planning is initiated very early in the lifetime of a product. Early focus on testing allows the test group to participate in requirements gathering, design, and code reviews. Maturity subgoals to support the above goal are as follows:
- The test phase is partitioned into several activities, such as test planning, unit testing, integration testing, system testing, and acceptance testing, so that the distinct activities are easily performed at the appropriate times in the life cycle of a software product. Different kinds of reviews, such as requirements review, design review, and code review, are identified.
- All those testing and review activities are integrated into the V-model of testing.
- All the testing and review activities are integrated into an institutionalized
- V-model of testing, and the organization must ensure that the model is followed.
- The organization supports an effective mechanism for the test group to communicate with developers, customers, and the marketing group. As a result, test engineers learn about the requirements, design details, customer expectations, and marketing philosophy of the organization. The more the test group is knowledgeable about the product, the more it can influence product quality. The upper management of an organization must facilitate such communication.
- Monitoring and control are
- (iv) Monitor and Control Testing Process important aspects of planning. Without monitoring it will not be known if a project is on course, and, consequently, no corrective measures can be taken to control the project. Level 3 concerns several test-related monitoring and control activities to provide visibility to the progress of a testing project. Management can take effective action for a test project to stay as close to the plan as possible when the progress of the project significantly differs from the plan. Progress of a test project can be measured as follows:
- Amount of Testing effort: This includes the number of test cases to be designed and the number of test cases to be executed.
- Cost of Testing: This represents all the cost in carrying out test-related activities.
- Schedule: This concerns the start and finish times of the test activities.
The following maturity subgoals are required to support the above goal:
- The organization develops policies and mechanisms to monitor and control test projects.
- A set of metrics related to the employed test process must be defined, recorded, and made available to all concerned test engineers.

<!-- p.607 -->
- 18.4 TESTING MATURITY MODEL
- A set of potential corrective actions and contingency plans must be defined and documented. It may be used when the actual progress of a testing project significantly differs from the plan.
- At level 4 of the TMM, testing

**Level 4. Management and Measurement** acquires a much larger scope and is not just another phase in a software development life cycle. The following are the maturity goals at level 4:
- Establish an organizationwide review program.
- Establish a test measurement program.
- Evaluate software quality.
- To augment the execu-
- (i) Establish Organizationwide Review Program tion-based testing, a review program is established to detect defects early in the life cycle of product development and at a lower cost. All software products, such as requirements documents and design documents, are reviewed. Moreover, test plans, test cases, and test procedures are thoroughly reviewed. Thus, reviews are performed throughout the life cycle of a product. Maturity subgoals that support this goal are as follows:
- Management should develop review policies and ensure that those policies are rigorously followed.
- The test group should develop goals, plans, procedures, and recording mechanisms for carrying out reviews.
- Objectives must be clearly defined.
- Members of the test group must be trained so that their effective partici- pation in review processes is ensured.
- A test measurement program is
- (ii) Establish Test Measurement Program established to measure productivity, progress, and quality of work associated with testing. For example, productivity in testing refers to the rate of test design in terms of number of test cases per person-day and the number of test cases executed by one person per day. The number of test cases reviewed by one person per day is another example of productivity in testing. Progress of testing refers to how much work has been completed with reference to how much is needed to be done.
Therefore, one must measure at regular intervals all the quantities that represent progress. Some examples of measurable quantities are the number of test cases that have been designed and the number of test cases that have been executed. Quality of a software product is measured in terms of failure intensity, that is, the number of failures observed per unit time. Maturity subgoals that support this goal are as follows:
- Test metrics should be identified along with their goals.
- A test measurement plan should be developed with data collection and analysis.
- An action plan should be developed to achieve process improvement by considering the measured data.

<!-- p.608 -->
- MATURITY MODELS
- An important goal of a software develop-
- (iii) Evaluate Software Quality ment process is to produce software products of the highest possible quality. A test group must measure the quality of a product to learn what quality a certain process can result in and take measures to improve the process with the objective of improving product quality. Therefore, the test group must identify the quality metrics, such as correctness, reliability, maintainability, and usability, for further improvement. The test group must evaluate the adequacy of a testing process for reliable assessment of the resulting qualities in a product. The maturity subgoals that support this goal are as follows:
- The organization should define quality attributes and quality goals for soft- ware products.
- Management should develop policies and mechanisms to collect test met- rics to support the quality goals.
- Optimiza-

**Level 5. Optimization, Defect Prevention, and Quality Control** tion and defect prevention are the concepts at the highest level, namely level 5.
Intuitively, optimization means spending less resources to achieve higher quality products, and defect prevention means taking measures throughout the development process so that products are largely defect free. At level 5, the maturity goals are as follows:
- Application of process data for defect prevention
- Statistical quality control
- Test process optimization
- At level 5, orga-
- (i) Application of Process Data for Defect Prevention nizations make a sustained effort to learn from experience to reduce the number of defects in a system. Defect prevention is an important characteristic of mature organizations. Test groups in mature organizations analyze defects and their patterns and perform root cause analysis to better understand the pattern of defects.
To prevent the recurrence of common defects in future projects, action plans are developed and processes are improved. Mechanisms must be in place to ensure that the action plans are followed. Such mechanisms include formation of a defect prevention team that interacts with developers to apply defect prevention activities in the development process. Maturity subgoals that support this goal are as follows:
- Management should establish a defect prevention team.
- Defects identified and removed are documented in each phase of the devel- opment.
- Each defect is analyzed to get to its root cause.
- Managers, developers, and the test group should interact to develop an action plan to eliminate recurrence of commonly occurring defects.
- Management should put in place a mechanism to implement and track the action plan.

<!-- p.609 -->
- 18.4 TESTING MATURITY MODEL
- At level 5, organizations further improve
- (ii) Statistical Quality Control the quality of software products by driving the testing process with statistical sampling, measurement of confidence levels, trustworthiness, and software reliability goals. This goal is stronger than the software quality evaluation goal at level 3.
It may be recalled that the quality evaluation goal focuses on different kinds of software qualities, such as functionality, reliability, usability, and robustness. Automated tools are used for defect collection and analysis. Usage modeling is used to perform statistical testing, where a usage model is selected from a subset of all possible usages of the software. From statistical testing one can conclude the general operational performance of the software product. Subgoals that support statistical quality control are as follows:
- The test group establishes high-level measurable quality goals, such as test case execution rate, defects arrival rate, and total number of defects that can be found during testing.
- Managers ensure that the new quality goals form a part of the test plan.
- The test group is trained in statistical testing and analysis methods: Pareto analysis, cause-and-effect diagram, flow chart, trend chart, histogram, scat- ter diagram, and control chart.
- User inputs are gathered for usage modeling.
- Test optimization refers to all those activ-
- (iii) Test Process Optimization ities which result in continuous improvement of the testing process. An essential element of test optimization is quantification of the testing process so that accurate measurements can be performed to find where further improvements are possible.
Test optimization involves the following activities:
- Identify the testing practices that can be improved.
- Define a mechanism to improve an identified practice.
- Put a mechanism in place to track the practice improvement mechanism.
- Continuously evaluate new test-related technologies and tools.
- Develop management support for technology transfer.
Maturity subgoals that support test process optimization are as follows:
- Establish a test process improvement group to monitor the testing process and identify areas for improvement.
- Evaluate new technologies and tools to improve the capability of the test- ing process. There must be management support to establish policies and mechanisms for this purpose.
- A mechanism is put in place for continual evaluation of the effectiveness of the testing process.
- Test stopping criteria are based on quality goals, which are discussed in
- Chapter 12.

<!-- p.610 -->
- MATURITY MODELS

#### SUMMARY
The CMM is a framework for evaluating and improving the present capability of a software development company. As the name suggests, the CMM can be used to assess to what extent the capability of an organization to develop software systems has matured. The model allows one to give a rating to an organization on a scale of 1–5, where 5 represents the highest maturity level. The model allows one to evaluate an organization by examining its current practices. Basically, the
CMM is a process improvement approach. In order to move to the next level of maturity, organizations need to adopt new practices relevant to the next maturity level. Level 1 is the initial level, level 2 is known as repeatable, level 3 is the defined level, level 4 is managed, and level 5 is the optimizing level. Each level is characterized by a set of key process areas.
- It is useful to recall that the CMM focuses on the entire development process, whereas the TPI model allows us to focus on a test process alone. A test process is a certain manner of performing activities related to defect prevention and detection.
Some examples of testing activities are identifying testing goals, preparing a test plan, and designing test cases. A test process needs to be improved for three reasons:
(i) A better test process should give more insight into the quality characteristics of a system, (ii) a better test process should reduce testing time, and (iii) a better test process should cost less. Tim Koomen and Martin Pol [4] introduced the idea of improving a test process by proposing the TPI model. Intuitively, any approach to improving a test process consists of the following four steps: (i) Determine an area for improvement, (ii) evaluate the current state of the test process, (iii) identify the next desired state and the means to achieve it, and (iv) execute the necessary changes to the process. A test process is evaluated with respect to 20 key areas, such as test strategy, moment of involvement, planning, and metrics. The maturity level of a test process is assessed on a scale of 1–13. The 13 levels of test process maturity are partitioned into three broad qualitative groups, namely, controlled, efficient, and optimizing.
- Finally, the TMM gives guidelines concerning how to improve a test process. In this model, the maturity of a testing process is evaluated on a scale of
1–5. Each of the five maturity levels is characterized by the concepts of maturity goals; maturity goals are supported by means of subgoals and activities, tasks, and responsibilities. The five levels of maturity are known as initial (level 1), phase definition (level 2), integration (level 3), management and measurement (level 4), and optimization, defect prevention, and quality control (level 5).

#### LITERATURE REVIEW
Numerous books and articles have been written about CMM and CMMI. A comprehensive article about CMM is by Paulk, Curtis, Chrissis, and Weber [2]—the first three authors are from the Software Engineering Institute. Two good books on
CMM and CMMI are by Land [3] and Mutafelija and Stromberg [7], respectively.
However, revisions are made to the CMM and CMMI documents from time to

<!-- p.611 -->
- REFERENCES time. Thus, it is useful to refer to the main web page of SEI for timely information about CMM and CMMI: http://www.sei.cmu.edu/.
- For additional information about the TPI model, the reader is referred to the book entitled Test Process Improvement by Koomen and Pol [4]. For additional information about the TMM, the reader is referred to the book entitled Practical
Software Testing by Burnstein [5].
- Another maturity model that is frequently adopted by organizations is known as the Six Sigma maturity model to address quality and customer satisfaction issues. Six Sigma was created by some of America's most gifted CEOs, people like
Motorola's Bob Galvin, AlliedSignal's Larry Bossidy, and GE's Jack Welch. Six
Sigma is a business-driven, multifaceted approach to process improvement, reduced costs, and increased profits. To achieve Six Sigma, a process must not produce more than 3.4 defects per million opportunities. The Six Sigma DMAIC methodology, consisting of the five steps define, measure, analyze, improve, and control, is an improvement system for existing processes falling below specification and looking for incremental improvement. The Six Sigma DMADV methodology, consisting of the five steps define, measure, analyze, design, and verify, is an improvement system used to develop new processes or products at Six Sigma quality levels.
It can also be employed if a current process requires more than just incremental improvement. Interested readers are encouraged to read the following books for detailed discussions of this subject:
- M. Harry, Six Sigma: The Breakthrough Management Strategy Revolutioniz- ing the World's Top Corporations, Random House, New York, 2000.
- T. Pyzdek, The Six Sigma Handbook, McGraw-Hill Professional, New York,

#### REFERENCES
1. R. R. Macala, Jr., L. D. Stuckey, and D. C. Gross. Managing Domain-Specific, Product-Line Devel-
- opment. Software Practice and Experience, Vol. 13, No. 3, 1996, pp. 57–68.
2. M. Paulk, B. Curtis, M. B. Chrissis, and C. V. Weber. Capability Maturity Model, Version 1.1. IEEE
- Software, July 1993, pp. 18–27.
3. S. Land. Jumpstart CMM/CMMI Software Process Improvement. Wiley, Hoboken, NJ, 2005.
4. T. Koomen and M. Pol. Test Process Improvement. Addison-Wesley, Reading, MA, 1999.
5. I. Burnstein. Practical Software Testing. Springer, New York, 2003.
6. I. Burnstein, A. Homyen, T. Suwanassart, G. Saxena, and R. Grom. A Testing Maturity Model
- for Software Test Process Assessment and Improvement. Software Quality Professional, September
- 1999, pp. 1–8.
7. B. Mutafelija and H. Stromberg. Systematic Process Improvement Using ISO 9001:2000 and CMMI .
- Artech House, Boston, MA 2003.

**Exercises**
1. Briefly explain the CMM architecture.
2. Briefly explain the five maturity levels in the CMM model.
3. Briefly explain the common features of key practices in the CMM model.

<!-- p.612 -->
- MATURITY MODELS
4. Briefly explain the idea of a test process.
5. Why is it important to improve a test process?
6. Briefly explain an intuitive approach to improving a test process.
7. Briefly explain how the current status of a test process can be evaluated.
8. Briefly explain the levels of maturity of key areas in the TPI model.
9. Briefly explain the main idea in the TMM.
10. Briefly explain the different levels in the TMM in terms of their maturity goals.

<!-- p.613 -->

#### GLOSSARY
- A man is born alone and dies alone; and he experiences the good and bad consequences of his karma alone; and he goes alone to hell or the supreme abode.
- — Chanakya
1xEvolution-data optimized (1xEV-DO)
- Communication standard for transmitting and receiving data frames over a wireless radio channel using CDMA technology.
Abstract Syntax Notation One (ASN.1)
- Notation to formally define the syntax of messages to be exchanged among an extensive range of applications involving the Internet.
Acceptance criteria
- Criteria a system must satisfy to be accepted by a customer and to enable the customer to determine whether to accept the system.
Acceptance test
- Formal testing conducted to determine whether a system satisfies its acceptance criteria.
Access terminal
- Can be a mobile phone, laptop, or personal digital assistant (PDA) with a wireless modem.
Accuracy
- Degree of conformity of a measured or calculated quantity to its actual (true)
value.
Adaptive random testing
- In adaptive random testing, test inputs are selected from a randomly generated set in such a way that these test inputs are evenly spread over the entire input domain.
Adjacent domain
- Two domains are adjacent if they have a boundary inequality in common.
Asynchronous transfer mode (ATM)
- Cell relay network protocol which encodes data traffic into small, fixed-sized (53 bytes = 48 bytes of data and 5 bytes of header information) cells. A connection-oriented technology in which a connection is established between the two endpoints before an actual data exchange begins.
Attributes
- Properties of the service delivered by the system to users.
Authentication
- Process of verifying the claimed identity of someone or something.
Authentication, authorization, and accounting (AAA)
- Network server used for controlling access to a network. An authentication process identifies the user. An authorization process implements policies that determine which resources and services a valid user may access. An accounting process keeps track of time and data resources used for billing and usage analysis.
Authorization
- Process of verifying whether an individual has permission to access a specific resource.
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.614 -->
- GLOSSARY
Automatable
- Test case that is a good candidate for automation.
Availability
- Measure of the readiness of a system. Simply put, availability is the proportion of time a system is in a functioning condition.
Backdoors
- Mechanism created by a computer program that allows anyone with knowledge of its existence to gain access to the system.
Backup/recoverability test
- Verifies that a system can be recouped after a failure. It is done by backing up to a point in the processing cycle before any error occurred and reprocessing all transactions that occurred after that point.
Bad fix
- Fix causing collateral damage.
Basic interconnection test
- Verifies whether the implementation can establish a basic interconnection before thorough tests are performed.
Basic test
- Provides a prima facie indication that the system is ready for more rigorous tests.
Behavior test
- Verifies the dynamic communication systems requirements of an implementation. These are the requirements and options that define the observable behavior of a protocol. A large part of behavior tests, which constitutes the major portion of communication system tests, can be generated from the protocol standards.
Beta testing
- Testing conducted by potential buyers prior to the release of the product.
The purpose of beta testing is intended not to find defects but to obtain feedback from the field to the developers about the usability of the product.
Big-bang integration
- Integration testing technique in which all the software modules are put together to construct the complete system so that the system as a whole can be tested.
Bit error test (BERT)
- Involves transmitting a known bit pattern over a channel and then verifying the received pattern for errors.
Black-box testing
- Also called functional testing, a testing technique that ignores the internal details of a system and focuses solely on the inputs accepted, outputs generated, and execution conditions.
Boot test
- Verifies that the system can boot up its software image from the supported boot options.
Bot
- Software agent in Internet parlance. A bot interacts with network services intended for people as if it were a person. One typical use of bots is to gather information. Another, more malicious use of bots is the coordination and operation of an automated attack on networked computers, such as a distributed denial-of-service attack.
Bottom-up integration
- Integration testing technique in which testing starts from the modules at the outermost branches of a module visibility tree and moves toward the modules making up the "main program."
Boundary inequality
- From a geometrical viewpoint, a domain is defined by a set of boundary inequalities, where each inequality defines a boundary of the domain.
Boundary value analysis (BVA)
- The aim of BVA is to select elements that are close to the boundaries of an input domain so that both the upper and lower edges of an equivalence class are covered by test cases.
Branch coverage
- Selecting program paths in such a manner that certain branches (i.e., outgoing edges of nodes) of a control flow graph are covered by the execution of those paths. Complete branch coverage means selecting some paths such that their execution causes all the branches to be covered.

<!-- p.615 -->
- GLOSSARY
Build
- Interim software image for internal testing within the organization. Eventually, the final build will be a candidate for system testing, and such a system may be released to customers.
Business acceptance testing (BAT)
- Undertaken within the supplier's development organization to ensure that the system will eventually pass the user acceptance testing.
Capability maturity model (CMM)
- Gives guidelines for improving a software development process. The model facilitates the evaluation of the maturity levels of processes on a scale of 1–5. Level 5 is the highest level of process maturity.
Capability test
- Checks that the implementation provides the observable capabilities based on the static communication system requirements. The static requirements describe the options, ranges of values for parameters, and timers.
Category partition method (CPM)
- Systematic, specification-based methodology that uses an informal functional specification to produce formal test specification.
Causal analysis
- A kind of analysis conducted to identify the root cause of a defect and initiate actions so that the source of the defect is eliminated.
Change request (CR)
- Formal request by a code reviewer to make a change to the code.
Characterizing sequence
- Sequences of the W-set of an FSM are called the characterizing sequences of the FSM.
Check-in request form
- For each fix that is checked into a build, a check-in request form is filled out by software developers and reviewed by the build engineering group.
Clean-room process
- Model introduced by IBM in the late 1980s. The process involves two cooperating teams—development and quality assurance teams—and five major activities: specification, planning, design and verification, quality certification, and feedback. The following ideas form the foundation of the clean-room process: (i) incremental development under statistical quality control (SQC), (ii) software development based on mathematical principles, and (iii) software testing based on statistical principles.
Closed boundary
- A boundary is closed if the data points on the boundary are a part of the domain of interest.
Closed domain
- A domain with all its boundaries closed.
Closure error
- Occurs if a boundary is closed when the intention is to have an open boundary or vice versa.
Collateral damage
- What occurs when a new feature or a defect fix in one part of the system causes a defect (damage) to another, possibly unrelated part of the system.
Combinatorial testing
- Test case selection method in which test cases are identified by combining values of several test input parameters based on some combinatorial strategy.
Command line interface test
- Verifies that the system can be configured in a specific way by using the command line interface.
Commercial off-the-shelf (COTS) components
- Software components produced by third-party vendor organizations that can be reused in a system. Often, these types of components are delivered without their source code.
Compatibility test
- Verifies that the system can work in the same manner across all platforms, operating systems, database management systems, and network operating systems.
Competent programmer hypothesis
- Assumption for mutation analysis, which states that programmers are generally competent, and they do not create "random" programs.

<!-- p.616 -->
- GLOSSARY
Compliance testing
- Also called conformance testing, the process of verifying whether a product meets the standard product specifications it was designed to meet.
Computation error
- Occurs when specific input data cause the program to execute the correct path but the output value is wrong.
Confidentiality
- Encrypting data by a sender such that only the intended receiver can decrypt it.
Configuration testing
- Reconfiguration activities during interoperability tests.
Conformance testing
- Process that verifies whether an implementation conforms to its specification.
Control flow graph (CFG)
- Graphical representation of the flow of control in a program unit.
Coordinated architecture
- Enhanced version of the distributed architecture, where the upper and lower testers are coordinated by a test management protocol.
Coupling effect
- Assumption for mutation analysis which states that if a test suite can reveal simple defects in a program, then it can also reveal more complicated combinations of simple defects.
Cross-functionality group
- In an organization the set of those groups that have different stakes in a product. For example, a marketing group, a customer support group, a development group, a system test group, a development group, and a product sustaining group are collectively referred to as a cross-functionality group in an organization.
Cyclomatic complexity (McCabe's complexity)
- Based on the graph theory concept and known as cyclomatic number, represents the complexity of a software module.
Data conversion acceptance criteria
- Used to measure and report the capability of the software to convert existing application data to new formats.
Data flow anomaly
- Sequence of "unusual" actions on a data variable, for example, two successive assignments of values to a data variable or referencing an undefined variable.
Data flow graph (DFG)
- Graphical representation of a program, where nodes represent computations and branches represent predicates, that is, conditions.
Debugging
- Process of determining the cause of a defect and correcting it; occurs as a consequence of a test revealing a defect.
Decision table
- Comprises a set of conditions and a set of effects. For each combinations of conditions, a rule exists. Each rule comprises a Y (yes), N (no), or—(don't care)
response and contains an associated list of effects or expected results.
Defect
- Flaw in a software with a potential to cause a failure.
Defect age
- Period of time from the introduction of a defect to its discovery.
Defect density
- Number of defects per thousand lines of code.
Defect prevention
- Preventive measures that can be taken during the development of code to reduce the errors in the program.
Defect priority
- Measure of how soon the defect needs to be fixed.
Defect removal efficiency (DRE)
- Ratio of the number of defects discovered in an activity to the number of defects that should have been found.
Defect severity
- Measure of the extent of the detrimental effect a defect can have on the operation of the product.
Definition of a variable
- A variable is said to be defined if the variable's memory location explicitly gets a value.

<!-- p.617 -->
- GLOSSARY
Degraded node test
- Verifies the operation of a system after a portion of the system becomes nonoperational.
Denial-of-service (DoS) attack
- Flooding an information system, such as a server, with a large number of requests for service to the point where the information system cannot respond.
Design verification test (DVT)
- Written and executed by the hardware group before integrating the hardware with the software system. Types of DVTs are diagnostic, electrostatic discharge, electromagnetic emission, electrical, thermal, environmental, acoustics, equipment packaging, safety, and reliability.
Deterministic finite-state machine
- FSM such that its output and the next state are a function of its current state and the input that is applied.
Device under test (DUT)
- Manufactured product undergoing testing.
Diagnostic tests
- Verify that the hardware components of the system are functioning as desired. Examples are power-on self test, Ethernet loop-back test, and bit error test.
Digital signature
- Encrypted message digest that is appended to the message. Producing a digital signature involves public key encryption and a hash function algorithm.
Distinguishing sequence
- Input sequence which generates a unique output sequence for a state when the input sequence is applied to an FSM starting at the given state.
Distributed architecture
- Test architecture where there is a PCO at the upper service boundary and another at the lower service boundary. The PCO at the lower service boundary is at the remote end of the N −1 service provider to indirectly control and observe N ASPs and N PDUs. This allows the upper and lower testers to reside in physically separate locations.
Domain error
- Occurs when specific input data cause the program to execute the wrong path in the program.
Dynamic unit testing
- Execution-based testing methodology in which a program unit is actually executed and its outcomes are observed.
Element management system (EMS) test
- Verifies EMS functionality, such as monitoring and managing the network elements.
Emulator
- A software emulator allows computer programs to run on a platform (computer architecture and/or operating system) other than the one for which the programs were originally written. Unlike simulation, which only attempts to reproduce a program's behavior, an emulator attempts to model, to various degrees, the states of the device being emulated.
Encryption
- Cryptographic technique used to provide confidentiality.
Engineering change (EC) document
- Provides a brief description of the issues and describes what changes are needed to be done to the original requirement.
Engineering change order (ECO)
- Formal document that describes a change to the hardware or software that is to be delivered to the customers. This document includes the hardware/software compatibility matrix and is distributed to operation, customer support, and the sales teams of the organization.
Entry criteria
- Criteria to be met before the start of a testing phase.
Error
- When an event activates a fault in a program, it first brings the program into an intermediate unstable state, called error, which, if and when it propagates to the output, eventually causes a system failure.

<!-- p.618 -->
- GLOSSARY
Error guessing
- Test design technique in which the experience of the testers is used to (i) guess the probable kinds and locations of faults in a system and (ii) design tests specifically to expose them. Designing test cases using the error guessing technique is primarily based on a tester's experience with code similar to the implementation under test.
Error seeding
- Process of intentionally adding known defects in a computer program for the purpose of estimating the number of defects remaining in the program during the process of testing and fault removal.
Equivalence class partitioning
- Divides the input domain of the system under test into classes (or groups) of test cases that have a similar effect on the system.
Equivalent mutant
- Mutant that is not distinguishable from the program under test.
Determining whether or not a mutant is equivalent to a program is in general undecidable.
Exit criteria
- Criteria specifying the conditions that must be met before the completion of a testing phase.
Extended finite-state machine
- Extension of a finite-state machine (FSM). An EFSM has the capability to perform additional computations such as updating values of variables, manipulating timers, and making decisions. The Specification and Description Language (SDL) provides a framework for specifying a system as one or more EFSMs.
Extensible authentication protocol (EAP)
- Authentication protocol described in Request for Comments (RFC) 2284. For wireless LANs, the EAP is known as EAP over LAN (EAPOL).
Extreme point
- Point is a point where two or more boundaries cross.
Extreme programming (XP)
- Software development methodology which is self-adaptive and people-oriented. XP begins with five values: communication, feedback, simplicity, courage, and respect. It then builds up 12 rules/recommendations which XP projects should follow.
Failure
- Manifested inability of a program to perform its required function. In other words, it is a system malfunction evidenced by incorrect output, abnormal termination, or unmet time and space constraints.
Failure intensity
- Expressed as the number of failures observed per unit time.
False negative
- Occurs when a potential or real attack is missed by an intrusion detection system. The more the occurrences of this scenario, the more doubtful the accountability of the intrusion detection system and its technology.
False positive
- Commonly known as false alarm, occurs when intrusion detection system reads legitimate activity as being an attack.
Fault
- Cause of a failure. For example, a missing or incorrect piece of code is a fault. A fault may remain undetected for a long time until some event activates it.
Fault-based testing
- Testing technique used to show that a particular class of faults is not resident in a program. The test cases are aimed at revealing specific kinds of predefined faults, for example, error guessing, fault seeding, or mutation testing.
Fault (error) seeding
- Process of intentionally adding known faults in a computer program for the purpose of monitoring the rate of detection and removal of faults and estimating the number of faults remaining in the program. Also used in evaluating the adequacy of tests.
Fault injection
- Method by which faults are introduced into a program. An oracle or a specification is available to assert that what was inserted made the program incorrect.

<!-- p.619 -->
- GLOSSARY
Fault simulation
- Process of inserting faults in a program. The inserted faults are not guaranteed to make the program incorrect. In fault simulation, one may modify an incorrect statement of a program and turn it into a correct program.
Feasible path
- Path in which there exists an input to cause the path to execute.
Feature
- Set of related requirements.
First customer shipment (FCS)
- New software build that is released to the first paying customer.
Finite-state machine (FSM)
- Automata with a finite number of states. The automata changes its state when an external stimulus is applied. The state of an FSM is defined as a stable condition in which the FSM rests until an external stimulus, called an input, is applied. An input causes an FSM to generate an observable output and to undergo a state transition from the current state to a new state where it stays until the next input occurs.
Frame relay (FR)
- Physical layer data transmission technique for moving data frames from one computer/router to another computer/router.
Full polling
- Used to check the status and any configuration changes of the nodes that are managed by an EMS server.
Functional specification document
- Requirements document produced by software developers to represent customer needs.
Functional testing
- Testing in which a program P is viewed as a function that transforms the input vector X i into an output vector Y i such that Y i = P(X i). The two key concepts in functional testing are as follows: (i) precisely identify the domain of each input and output variable and (ii) select values from a data domain having important properties.
Function point (FP)
- Unit of measurement to express the amount of business functionality an information system provides to a user. Function points were defined in
1977 by Alan Albrecht at IBM.
Gantt chart
- Popular bar chart to represent a project schedule.
Gold standard oracle
- Scheme in which previous version of an existing application system is used to generate expected results.
Graphical user interface test
- Verifies the look-and-feel interface of an application system.
Handoff
- Procedure for transferring the handling of a call from one base station to another base station.
Hash function
- Algorithm that takes an input message of arbitrary length and produces a fixed-length code. The fixed-length output is called a hash, or a message digest, of the original input message.
Hazard
- State of a system or a physical situation which, when combined with certain environmental conditions, could lead to an accident or mishap. A hazard is a prerequisite for an accident.
High-availability tests
- Verify the redundancy of individual hardware and software modules. The goal here is to verify that the system recovers gracefully and quickly from hardware and software failure without impacting the operation of the system. It is also known as fault tolerance.
High-level design document
- Describes the overall system architecture.

<!-- p.620 -->
- GLOSSARY
Ideal test
- If we can conclude, from the successful execution of a sample of the input domain, that there are no faults in the program, then the input sample constitutes an ideal test.
Implementation under test (IUT)
- Implementation subject to tests. An IUT can be a complete system or a component thereof.
Inappropriate action
- Calculating a value in a wrong way, failing to assign a value to a variable, or calling a procedure with a wrong argument list.
Inappropriate path selection
- If there is a faulty association between a program condition and a path, then a wrong path is selected, and this is called inappropriate path selection.
Infeasible path
- Program path that can never be executed.
Inferred requirement
- Anything that a system is expected to do but is not explicitly stated in the specification.
In-parameter-order (IPO) testing
- Combinatorial testing technique for the generation of test cases that satisfy pairwise coverage.
In-process metrics
- Monitor the progress of the project and use these metrics to steer the course of the project.
Input vector
- Collection of all data entities read by a program whose values must be fixed prior to entering the unit.
Inspection
- Step-by-step peer group review of a work product, with each step checked against predetermined criteria.
Installability test
- Ensures that the system can be correctly installed in the customer environment.
Integrity checking
- Verifying whether or not data have been modified in transit.
Internet Protocol (IP)
- Routing protocol used for moving data across a packet-switched internetwork. The IP is a network layer protocol in the Internet protocol suite.
Internet Protocol Security (IPSec)
- Network layer security protocol which provides security features, including confidentiality, authentication, data integrity, and protection against data replay attacks.
Interoperability test
- Verifies that the system can interoperate with third-party products.
Intersystem testing
- Integration testing in which all the systems are connected together and tests are conducted from end to end.
Intrasystem testing
- Low-level integration testing with the objective of putting the modules together to build a cohesive system. Intrasystem testing requires combining modules together within a system.
Ishikawa diagram
- Also known as a fishbone diagram or cause-and-effect diagram, shows the causes of a certain event. It was first used by Kaoru Ishikawa in the 1960s and is considered one of the seven basic tools of quality management: histogram, Pareto chart, check sheet, control chart, cause-and-effect diagram, flowchart, and scatter diagram.
JUnit
- Automated testing framework used by developers who implement program units and unit tests in the Java programming language.
Key process area (KPA)
- A CMM maturity level contains key process areas. KPAs are expected to achieve goals and are organized by common features.
Lean
- Methodology that is used to speed up and reduce the cost of a manufacturing process by removing waste. The principle to eliminate waste has been borrowed from the ideas of Taiichi Ohno—the father of the Toyota Production System. The lean development

<!-- p.621 -->
- GLOSSARY methodology is summarized by the following seven principles: eliminate waste, amplify learning, decide as late as possible, deliver as fast as possible, empower the team, build integrity, and see the whole. The lean process is a translation of the lean manufacturing principles and practices to the software development domain.
Light emitting diode (LED) test
- Verifies the functioning of the LED indicator status.
The LED tests are designed to ensure that the visual operational status of the system and the submodules is correct.
Lightweight Directory Access Protocol (LDAP)
- Protocol derived from the X.500 standard and defined in Request for Comments (RFC) 2251. LDAP is similar to a database but can contain more descriptive information. LDAP is designed to provide fast response to high-volume lookups.
Lightweight Extensible Authentication Protocol (LEAP)
- Cisco-wireless EAP which provides username/password-based authentication between a wireless client and an access control server.
Load and scalability test
- Exercises the system with multiple actual or virtual users and verifies whether it functions correctly under tested traffic levels, patterns, and combinations.
Local architecture
- Test architecture where the PCOs are defined at the upper and lower service boundaries of the IUT.
Logging and tracing test
- Verifies the configuration and operation of logging and tracing functionalities.
Logic fault
- When a program produces incorrect results independent of resource required, the fault is caused due to inherent deficiencies in the program and not due to lack of resource. The deficiencies are in the form of requirement faults, design faults, and construction faults.
Lower tester
- Tester entity responsible for the control and observation at the appropriate
PCO either below the IUT or at a remote site.
Low-level design document
- Detailed specification of the software modules within the architecture.
Maintainability
- Aptitude of a system to undergo repair and evolution.
Management information base (MIB)
- Database used to manage the devices in a communication network.
Manufacturing view of quality
- Quality is seen as conforming to requirements. The concept of process plays a key role in the manufacturing view.
Marketing beta
- Beta testing that builds early awareness and interest in the product among potential buyers.
Mean time between failure (MTBF)
- Expected time between two successive failures of a system. Technically, MTBF should be used only in reference to repairable items, while
MTTF should be used for nonrepairable items. However, MTBF is commonly used for both repairable and nonrepairable items.
Mean time to failure (MTTF)
- Mean time expected until the first failure of a piece of equipment. MTTF is a statistical value and is meant to be the mean over a long period of time and a large number of units. MTTF is a basic measure of reliability for nonrepairable systems.
Mean time to repair (MTTR)
- Amount of time between when something breaks and when it has been repaired and is fully functional again. MTTR represents the amount of time that the device was unable to provide service.
Milestone
- Major checkpoint, or a subgoal, identified on the project or testing schedule.

<!-- p.622 -->
- GLOSSARY
Mishap
- Also called an accident, an unintended event that results in death, injury, illness, damage or loss of property, or harm to the environment.
Missing control flow paths
- There is no code to handle a certain condition. This occurs when we fail to identify the condition and, thereby, fail to specify a computation in the form of a path.
Module test
- Verifies that all the modules function individually as desired within the system. The intent here is to verify that the system along with the software that controls these modules operates as specified in the requirement specification.
Mutation analysis
- Involves the mutation of source code by introducing statements or modifying existing statements in small ways. The idea is to help the tester develop effective tests or locate weaknesses in the test data or in the code that are seldom or never accessed during execution.
Network element
- Network node residing on a managed network and running an SNMP agent.
Network management station
- Executes management applications that monitor and control network elements.
New technology LAN manager (NTLM)
- Authentication protocol used in various
Microsoft network protocol implementations. NTLM employs a challenge–response mechanism for authentication in which clients are able to prove their identities without sending a password to the server.
Nondeterministic finite-state machine
- FSM in which the next-state function is not solely determined by its present state and an input. An internal event too can cause a state transition. In addition, given an external input in some states, the next state of the FSM cannot be uniquely determined.
Off point
- Given a boundary, an off point is a point away from the boundary. One must consider a domain of interest and its relationship with the boundary while identifying an off point.
On-line insertion and removal test
- Verifies the individual module redundancy including the software that controls these modules.
On point
- Given a domain boundary, an on point is a point on the boundary or very near the boundary but still satisfying the boundary inequality.
Open boundary
- Boundary with data points that are not a part of the domain of interest.
Open domain
- Domain with all its boundaries open with respect to the domain.
Operational profile
- Set of operations supported by a system and their probability of occurrence. An operational profile is organized in the form of a tree structure, where each arc is labeled with an action and its occurrence probability.
Oracle
- Mechanism that verifies the correctness of program outputs. An oracle can be a specification, an expert, a body of data, or another program.
Original equipment manufacturer (OEM)
- Company that builds products or components which are used in other products sold by another company, often called a value-added reseller, or VAR. An OEM typically builds a product to an order based on the designs of the VAR. For example, hard drives in a computer system may be manufactured by a corporation separate from the company that assembles and markets computers.
Orthogonal array (OA) testing
- Combinatorial testing technique for selecting a set of test cases from a universe of tests and making testing efficient and effective. OA testing is based on a special matrix called a latin square in which the same symbol occurs exactly once in each row and column.

<!-- p.623 -->
- GLOSSARY
Orthogonal defect classification (ODC)
- Scheme for classifying software defects and guidance for analyzing the classified aggregate defect data.
Packet data serving node (PDSN)
- Provides access to the Internet, intranets, and application servers for mobile stations utilizing a CDMA2000 radio access network (RAN). Acting as an access gateway, a PDSN entity provides simple IP and mobile IP access, foreign agent support, and packet transport for virtual private networking. It acts as a client for an authentication, authorization, and accounting (AAA) server and provides mobile stations with a gateway to the IP network.
Pairwise coverage
- Requires that, for a given number of input parameters to the system, each possible combination of values for any pair of parameters be covered by at least one test case. It is a special case of combinatorial testing.
Pairwise testing
- Integration testing technique in which only two interconnected systems are tested in an overall system. The purpose of pairwise testing is to ensure that the two systems under consideration can function together, assuming that other systems within the overall environment behave as expected.
Parametric oracle
- Scheme in which an algorithm is used to extract some parameters from the actual outputs and compares them with the expected parameter values.
Pareto principle
- States that 80% of the problems can be fixed with 20% of the entire effort. It is also known as the 80–20 rule.
Partition testing
- Testing technique in which the input domain of the program is divided into nonoverlapping subdomains; next, one test input is selected from each subdomain.
The basic assumption is that all the elements within a subdomain essentially cause the system to behave the same way and that any element of a subdomain will expose an error in the program as any other element in the same domain.
Path
- Sequence of statements in a program or a program unit. Structurally, a path is a sequence of statements from the initial node of a CFG to one of the terminating nodes.
Path predicate
- Set of predicates associated with a path.
Path predicate expression
- Interpreted path predicate.
Perfect oracle
- Scheme in which the system (IUT) is tested in parallel with a trusted system that accepts every input specified for the IUT and "always" produces the correct result.
Performance fault
- Causes a program to fail to produce the desired output within specified resource limitations.
Performance test
- Determines how actual system performance compares to predicted system performance. Tests are designed to verify response time, execution time, throughput, resource utilization, and traffic rate.
Ping
- Computer network tool used to test whether a particular host is reachable across an
IP network. Ping works by sending ICMP "echo request" packets to the target host and listening for ICMP "echo response" replies. Using interval timing and response rate, ping estimates the round-trip time and packet loss rate between hosts.
Point of control and observation (PCO)
- Well-designated point of interaction between a system and its users.
Point-to-point protocol (PPP)
- Data link protocol commonly used to establish a direct connection between two nodes over serial cable, phone line, trunk line, and cellular telephone.
Power cycling test
- Verifies that a system consistently boots and becomes operational after a power cycle.

<!-- p.624 -->
- GLOSSARY
Power of test methods
- Used to compare test methods. The notion of at least as good as is an example of comparing the power of test methods. A test method M is at least as good as a test method N if, whenever N reveals a fault in a program P by generating a test, method M reveals the same fault by generating the same test or another test.
Power-on self-test (POST)
- Determines whether or not the hardware components are their proper states to run the software.
Predicate
- Logical function evaluated at a decision point.
Predicate coverage
- Exploring all possible combinations of truth values of conditions affecting a selected path for all paths.
Predicate interpretation
- Symbolically substituting operations along a path in order to express the predicates solely in terms of the input vector and a constant vector.
Product view of quality
- The central hypothesis in this view is: if a product is manufactured with good internal properties, then it will have good external qualities.
Program mutation
- Making a small change to a program to obtain a new program called a mutant. A mutant can be equivalent or inequivalent to the original program. Program mutation is used in evaluating the adequacy of tests.
Protected extensible authentication protocol (PEAP)
- Method to securely transmit authentication information, including passwords, over a wireless network.
Quality assurance (QA)
- (i) A planned and systematic pattern of all actions necessary to provide adequate confidence that an item or product conforms to established technical requirements and (ii) a set of activities designed to evaluate the process by which products are developed or manufactured.
Quality circle (QC)
- Volunteer group of workers, usually members of the same department, who meet regularly to discuss the problems and make presentations to management with their ideas to solve the problems. Quality circles were started in Japan in
1962 by Kaoru Ishikawa as another method of improving quality. The movement in Japan was coordinated by the Union of Japanese Scientists and Engineers (JUSE).
Quality control
- Set of activities designed to evaluate the quality of developed or manufactured products.
Quality criterion
- Attribute of a quality factor that is related to software development.
For example, modularity is an attribute of the architecture of a software system.
Quality factor
- Behavioral characteristic of a system. Some examples of high-level quality factors are correctness, reliability, efficiency, testability, portability, and reusability.
Quality management
- The focus of a quality management group is to ensure process adherence and customize software development processes.
Quality metric
- Measure that captures some aspect of a quality criterion. One or more quality metrics are associated with each criterion.
Quick polling
- Used to check whether a network element is reachable by doing a ping on the node using the SNMP Get() operation.
Radio access network (RAN)
- Part of a mobile telecommunication system. It implements a radio access technology. Conceptually, it lies between the mobile phones and the core network (CN).
Random testing
- Test inputs are selected randomly from the input domain of the system.
Referencing a variable
- A variable is said to be referenced if the value held in the variable's memory location is fetched.

<!-- p.625 -->
- GLOSSARY
Regression testing
- Selective retesting of a system or a component to verify that modifications have not caused unintended effects and that the system or the component still complies with its specified requirements.
Regulatory test
- Ensures that the system meets the requirements of government regulatory bodies.
Release note
- Document that accompanies a build or a released software. A release note contains the following information: changes since the last build or release, known defects, defects fixed, and added features.
Reliability test
- Measures the ability of the system to keep operating over an extended period of time.
Reliable criterion
- A test selection criterion is reliable if and only if either all tests selected by the criterion are successful or no test selected by the criterion is successful.
Remote architecture
- Architecture where the IUT does not have a PCO at the upper service boundary and no direct access to the lower service boundary is available.
Remote authentication dial-in user service (RADIUS)
- AAA protocol for applications such as network access and IP mobility.
Requirement
- Description of the needs or desires of users that a system is supposed to implement.
Reset sequence
- Input sequence that puts an implementation to its initial state independent of the state that the implementation is in before the reset sequence is applied.
Rework cost
- Cost of fixing the known defects.
Robustness test
- Verifies how robust a system is, that is, how gracefully it behaves in error situation or how it handles a change in its operational state.
Root cause analysis (RCA)
- Class of problem solving methods aimed at identifying the root causes of problems. The practice of RCA is predicated on the belief that problems are best solved by attempting to correct or eliminate root causes, as opposed to merely addressing the immediately obvious symptoms.
Safety assurance
- A safety assurance program is established in an organization to eliminate hazards or reduce their associated risks to an acceptable level.
Safety critical software system
- Software system whose failure can cause loss of life.
Sandwich integration
- Testing technique in which the software modules are integrated using a mix of top-down and bottom-up techniques.
Scaffolding
- Computer programs and data files built to support software development and testing but not intended to be included in the final product. Scaffolding code simulates the functions of components that do not exist yet and allow the program to execute. Scaffolding code involves the creation of stubs and test drivers.
Scalability test
- Verifies whether the system can scale up to its engineering limits.
Scrum
- Project management method for software development. The approach was first described by Takeuchi and Nonaka in "The New Product Development Game" (Harvard
Business Review, January/February 1986). It is an iterative, incremental process for developing any product or managing any work.
Secure shell (SSH)
- Set of standards and an associated network protocol that allow establishing a secure channel between a local and a remote computer. SSH is typically used to log in to a remote machine and execute commands.
Secure socket layer (SSL)
- Protocol that provides endpoint authentication and communication privacy over the Internet using cryptography.

<!-- p.626 -->
- GLOSSARY
Security
- Branch of computer science which deals with protecting computers, network resources, and information against unauthorized access, modification, and/or destruction.
Serviceability
- Ability of technical support personnel to debug or perform root cause analysis in pursuit of solving a problem with a product. Serviceability is also known as supportability.
Shewhart cycle
- Also referred to as the Deming cycle after W. Edwards Deming, named after Walter Shewhart, who introduced the concept in his book Statistical Method from the
Viewpoint of Quality Control, Dover Publications, New York, 1986. It is a continuous improvement cycle known as plan, do, check, and act (PDCA).
Shifted boundary
- Shifted boundary error is said to occur if the actual boundary is parallel to but not the same as the boundary of interest.
Shrink wrap
- Material made of polymer plastic with a mix of polyesters. When heat is applied to this material, it decreases in size so that it forms a seal over whatever it was covering. The shrink wrap provides a tamper-evident seal that helps ensure freshness and discourage pilfering. Shrink wrap is commonly found on CDs, DVDs, software packages, and books.
Simple Network Management Protocol (SNMP)
- Part of the IP suite as defined by the
Internet Engineering Task Force. The protocol is used by network management systems for monitoring network-attached devices for conditions that warrant administrative attention.
Simulator
- Imitation of some real thing, state of affairs, or process. The act of simulating something generally entails representing certain key characteristics or behaviors of a selected physical or abstract system.
Six Sigma
- Set of practices originally developed by Motorola to systematically improve processes by eliminating defects. The term Six Sigma refers to the ability of highly capable processes to produce output within specification. In particular, processes that operate with Six Sigma quality produce at defect levels below 3.4 defects per (one) million opportunities.
Softer handoff
- Handoff procedure in which a user-level communication uses two sectors of a single base station simultaneously.
Soft handoff
- Handoff procedure in which a user-level communication uses two base stations simultaneously.
Software image
- Compiled software binary.
Software reliability
- Failure intensity of a software system operating in a given environment.
Specification and Description Language (SDL)
- High-level specification language which is built around the following concepts: system, which is described hierarchically by elements called systems, blocks, channels, processes, services, signals, and signal routes;
behavior, which is described using an extension of the FSM concept; data, which are described using the concept of abstract data types and commonly understood program variables and data structures; and communication, which is asynchronous.
Spiral model
- Also known as the spiral life-cycle model, a systems development method (SDM) used in information technology (IT). This model of development combines the features of the prototyping model and the waterfall model. The spiral model was defined by Barry Boehm in his 1988 article "A Spiral Model of Software Development and
Enhancement" (IEEE Computer, May 1988, pp. 61-72).
Spoilage
- Metric that uses defect age and distribution to measure the effectiveness of testing.

<!-- p.627 -->
- GLOSSARY
Stakeholder
- Person or organization that influences a system's behavior or that is impacted by the system.
Statement coverage
- Selecting paths in such a manner that certain statements are covered by the execution of those paths. Complete statement coverage means selecting some paths such that their execution causes all statements to be covered.
Static unit testing
- Non-execution-based unit testing. In static unit testing, a programmer does not execute the unit; rather, it involves formal review or verification of code.
Statistical oracle
- Special case of parametric oracle in which statistical characteristics of the actual test results are verified.
Statistical testing
- Testing technique which uses a formal experimental paradigm for random testing according to a usage model of the software. In statistical testing a model is developed to characterize the population of uses of the software, and the model is used to generate a statistically correct sample of all possible uses of the software.
Stress test
- Evaluates and determines the behavior of a software component when the offered load is in excess of its designed capacity.
Stub
- "Dummy subprogram" that replaces a module that is called by the module to be tested. A stub does minimal data manipulation, such as print verification of the entry, and returns control to the unit under test.
Sustaining phase
- Optimizing and refining software that is working and focusing much more solidly on customers and competitors to ensure that one does not lose what has been acquired.
Sustaining test engineer
- Test engineer responsible for testing the product in its sustaining phase.
System integration test (SIT)
- Testing phase in which software components, hardware components, or both are combined and tested to evaluate their interactions.
System resolution test
- Probes to provide definite diagnostic answers to specific requirements.
System testing
- Comprehensive testing undertaken to validate an entire system and its characteristics based on the requirements and the design.
Technical beta
- Testing conducted to obtain feedback about the usability of the product in a real environment with different configurations. The idea is to obtain feedback from a limited number of users who commit considerable amount of time and thought to their evaluation.
Telnet
- Network-based application that is used to provide user-oriented command line login sessions between hosts on the Internet.
Testability requirement
- Requirement that it is possible to construct a test objective which will determine if a system property has been satisfied.
Test adequacy
- Goodness of a test. If a test does not reveal any fault in a program, it does not mean that there are no faults in the program. Therefore, it is important to evaluate the goodness of a test.
Test architecture
- Abstract architecture described by identifying the points closest to the
IUT at which control and observation are specified. The abstract test architectures can be classified into four major categories: local, distributed, coordinated, and remote.
Test automation
- Using test tools to execute tests with little or no human intervention.
Test case
- Pair of input and the expected outcome. A test case covers a specific test objective.

<!-- p.628 -->
- GLOSSARY
Test case design yield (TCDY)
- Commonly used metric to measure the test case design effectiveness.
Test case effectiveness
- Measure of the quality of test cases in terms of their fault revealing capability.
Test case escaped
- Sometimes defects are found in the testing cycle for which there are no test cases designed. For those defects new test cases are designed, which are called test case escaped.
Test case library
- Compiled library of reusable test steps of basic utilities that are used as building blocks to facilitate the development of automated test scripts.
Test coordination procedure
- Set of rules to coordinate the actions of the upper and the lower testers.
Test cycle
- Partial or total execution of all the test suites planned for a given system testing phase. System testing involves at least one test cycle.
Test data
- Element of the input domain of a program. Test data are selected by considering some selection criteria.
Test-driven development (TDD)
- Software development methodology in which programmers write unit tests before the production code.
Test driver
- Program that invokes a unit under test, passes inputs to the unit under test, compares the actual outcome with the expected outcome from the unit, and reports the ensuing test result.
Test effectiveness
- Measure of the quality of the testing effort.
Test effort
- Metric specifying the cost and the time required to create and execute a test case in person-days.
Test environment
- Setting in which system tests are executed. It is also known as a test bed.
Test event
- Atomic interaction between the IUT and an upper or lower tester.
Test first
- Software development methodology in which the programmers write unit tests before the code.
Testing maturity model (TMM)
- Gives guidance concerning how to improve a test process. The maturity of a test process is represented in five levels, or stages, namely,
1–5. Each stage is characterized by the concepts of maturity goals, supporting maturity goals, and activities, tasks, and responsibilities (ATRs).
Testing and test control notation (TTCN)
- Programming language dedicated to testing of communication protocols and web services. Up to version 2 the language was unconventionally written in the form of tables, and the language used to be called Tree and
Tabular Combined Notation (TTCN) and was renamed to Testing and Test Control
Notation in version 3.
Test management protocol
- Protocol used to implement test coordination procedures by using test management protocol data units (TM-PDUs) in the coordination architecture.
Test objective
- Description of what needs to be verified in order to ensure that a specific requirement is implemented correctly.
Test oracle
- Can decide whether or not a test case has passed. An oracle provides a method to (i) generate expected results for the test inputs and (ii) compare the expected results with the actual results of the implementation under test.
Test predicate
- Description of the conditions or combination of conditions relevant to the correct operation of a program.

<!-- p.629 -->
- GLOSSARY
Test prioritization
- Ordering the execution of test cases according to certain criteria.
Test process
- Certain manner of performing activities related to defect detection.
Test process improvement (TPI) model
- Allows one to evaluate the maturity levels of test processes. The current status of a test process is evaluated from 20 viewpoints, known as key areas. The status of a test process with respect to a key area is represented in terms of one of four levels of maturity—A, B, C, and D. Level A is the lowest level of maturity, and maturity level ascends from A to D.
Test purpose
- Specific description of the objective of the corresponding test case.
Test selection
- Carefully selecting a subset of the test suites on the basis of certain criteria. A chosen subset of the test suites are used to perform regression testing.
Test selection criterion
- Property of a program, a specification, of a data domain.
Test suite
- Group of test cases that can be executed as a package in a particular sequence.
Test suites are usually related by the area of the system that they exercise, by their priority, or by content.
Test tool
- Hardware or software product that replaces or enhances some aspect of human activity involved in testing.
Test vector
- Also called test input vector, an instance of the input to a program.
Tilted boundary
- Error that occurs if the actual boundary intersects with the intended boundary.
Top-down integration
- A kind of integration testing technique in which testing starts at the topmost module of the program, often called the "main program," and works toward the outermost branches of the visibility tree, gradually adding modules as integration proceeds.
Total quality control (TQC)
- Management approach for an organization centered on quality and based on the participation of all its members and aiming at long-term success through customer satisfaction and benefits to all members of the organization and to the society. Total quality control was the key concept of Armand Feigenbaum's 1951 book,
Quality Control: Principles, Practice, and Administration. Republished in 2004 as Total
Quality Control, McGraw-Hill, New York.
Traceability matrix
- Allows one to make a mapping between requirements and test cases both ways.
Transcendental view of quality
- Quality that can be recognized through experience but not defined in some tractable form.
Transfer sequence
- Minimum-length input sequence that brings an implementation from its initial state into a given state.
Transition tour
- State transitions defined in an FSM specification are executed at least once by applying an input sequence to an implementation, starting from the initial state of the FSM. Such an input sequence is called a transition tour of the FSM.
Transmission Control Protocol (TCP)
- Core protocol of the IP suite. Applications on networked hosts can create connections with one another using the TCP; data segments are transmitted over a TCP connection for higher reliability. The protocol guarantees reliable and in-order delivery of data segments. TCP supports many of the Internet's popular applications, including the World Wide Web, e-mail, and secure shell.
Transport layer security (TLS)
- Provides endpoint authentication and communication privacy over the Internet using cryptography.
Tunneled transport layer security (TTLS)
- Similar to the TLS protocol, but client authentication is extended after a secure transport connection has been established.

<!-- p.630 -->
- GLOSSARY
Undefinition of a variable
- A variable is said to be undefined if the variable's memory location holds a value which is not meaningful anymore.
Unique input–output (UIO) sequence
- Essentially an input sequence such that the corresponding output sequence uniquely identifies the state that an implementation was in before the UIO sequences was applied.
Unified modeling language (UML)
- Standardized specification language for object modeling. UML is a general-purpose modeling language that includes a graphical notation used to create an abstract model of a system.
Unit
- Program unit or module that may be viewed as a piece of code implementing a
"low"-level function.
Unit testing
- Testing a program unit in isolation. Unit testing is performed by the programmer who wrote the program unit.
Unit under test
- Program unit that is being tested in the context of an emulated environment.
Upgrade/downgrade test
- Verifies that the system software build can be upgraded or downgraded.
Upper tester
- Tester entity that controls and observes the upper service boundary of the
IUT.
Usability test
- Means of measuring how well people can use some human-made object, such as a web page, a computer interface, a document, or a device, for its intended purpose.
Usage profile
- Software profile that characterizes operational use of a software system.
Operational use is the intended use of the software in the intended environment.
User acceptance testing (UAT)
- Conducted by the customer to ensure that the system satisfies the contractual acceptance criteria.
User view of quality
- Extent to which a product meets user needs and expectations.
Valid criterion
- A test selection criterion is valid if and only if whenever a program under test contains a fault, the criterion selects a test that reveals the fault.
Validation
- Process of ensuring that the software meets its customer's expectations.
Value-based view of quality
- The central idea in the value-based view is how much a customer is willing to pay for a certain level of quality.
Verdict
- A test verdict is a statement of pass, fail, or inconclusive that is associated with a test case. Pass means that the observed outcome satisfies the test purpose and is completely valid with respect to the requirement. Fail means that the observed outcome is invalid with respect to the requirement. An inconclusive verdict means that the observed outcome is valid with respect to the requirement but inconclusive with respect to the test purpose.
Verification
- Process of ensuring the correspondence of an implementation phase of a software development process with its specification.
Virtual circuit (VC)
- Communication arrangement in which data from a source user may be passed to a destination user over more than one real communication circuit during a single period of communication; the switching is hidden from the users. A permanent virtual circuit (PVC) is a virtual circuit established for repeated use between the same data terminal equipments (DTE). In a PVC, the long-term association is identical to the data transfer phase of a virtual call. Permanent virtual circuits eliminate the need for repeated call setup and clearing. On the other hand, switched virtual circuits (SVCs) are generally set up on a per-call basis and are disconnected when calls are terminated.

<!-- p.631 -->
- GLOSSARY
Virus
- Software component that is capable of spreading rapidly to a large number of computers but cannot do so all by itself. It has to spread using the assistance of another program.
Walkthrough
- Review where a programmer leads a review team through a manual or simulated execution of the product using predefined scenarios.
Waterfall model
- Sequential software development model in which development is seen as flowing steadily downward—like a waterfall—through the phases of requirements analysis, design, implementation, testing, integration, and maintenance. The origin of the term "waterfall" is often said to be an article (Managing the Development of Large
Software Systems: Concepts and Techniques, in Proceedings of WESCON, August 1970, pp. 1-9. Reprinted in ICSE, Monterey, CA, 1987, pp. 328-338) published in 1970 by W.
W. Royce.
White-box testing
- Testing methodology in which one primarily takes into account the internal mechanisms, such as code and program logic, of a system or component.
Worm
- Software component that is capable of, under its own means, infecting a computer system.
W -set
- Set of input sequences for an FSM. When the set of inputs is applied to an implementation of the FSM in an intended state, one expects to observe outputs which uniquely identify the state of the implementation.
Zero-day attack
- Presents a new and particularly serious kind of threat. Developed specifically to exploit software vulnerabilities before patches are available, these attacks are not recognized by traditional security products: they enter a network undetected, giving absolutely no time to prepare for a defense.

<!-- p.632 -->

<!-- p.633 -->

#### INDEX
- One of the great defects of English books printed in the last century is the want of an index.
- — Lafcadio Hearn a.k.a Koizumi Yakumo
1+1 redundancy, 207
- activities performed, 553
1xEV-DO, 207–208
- activities, tasks, and responsibilities
2-way tests, See pairwise testing
- (ATRs), See ATRs
3-way tests, 235
- activity, 428
4-way tests, 235
- actual behavior, 19
80/20 ratio, 507
- actual outcome, 15
80/20 rule, See Pareto analysis
- adaptability, 533
AAA server, 208
- adapters, 185 ability to perform, 553
- adaptive maintenance, 440–441
Abnormal (A), 114–115
- adaptive random testing, 254–255 abstract syntax notation one (ASN.1), 201
- adequacy
ACC, See acceptance criteria change
- criteria, 47 acceptance
- criterion, 44 beta, 435
- of testing, 42–45 criteria, 451, 461
- properties, 47 criteria change (ACC), 464
- adequate, 47 test engineer, 464
- adjacent domain, 136, 142 test execution, 463–464
- adjustable, 508 test in XP, 466–467
- Administrator, 401 test plan, 461–463
- AETG, 260 test report, 464–466
- age, 429 testing, 17, 450
- agile software development, 18, 22 access
- airlink, 208 audit, 529
- Albrecht, A. J. , 380 control, 529
- all path coverage, 96–97 terminal (AT), 208
- all-combination testing, 235 accident, See mishap
- all-c-uses, 122 accomplish, 508
- all-c-uses/some-p-uses, 123 accounting management, 199
- all-defs , 121 accuracy, 453, 529, 531
- all-du-paths, 123 all-pair testing, See pairwise testing acoustic test, 176 actions , 365
- all-p-uses, 122 active mode, 207
- all-p-uses/some-c-uses, 123
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.634 -->
- INDEX all-uses, 123
- BIOS, See basic input-output system analyzability, 533
- BIT, See built-in test approximate solution, 144
- bit error test (BERT), 196 arrays, 227–228
- black-box arrival and resolution of defects (ARD),
- component testing, 185 testing, 20–21, 163
ASN.1, See abstract syntax notation one
- Blocked, 349
ASP, 291
- Boomerang, 442–444 aspect-oriented def-use, 131
- boot tests, 194 aspect-oriented programs, 131
- boring and time consuming, 396 assertions, 61
- bot, 459
Assign State, 328
- bottom-up, 171–173
Assigned, 410
- bound checker , 77 assumptions, 364
- boundary asynchronous transfer mode (ATM), 335
- inequalities, 141
ATRs, 569
- tilt, 149, 152 attractiveness, 533
- value analysis (BVA), 246–248 authentication, 199, 208, 458
- value tests, 205 author, 56
- brainstorm, 433 authorization, 199, 208, 394
- branch coverage, 98–99, 127 automatable, 403
- breakpoint, See debugger automated teller machine (ATM), 313–315
- breakpoints debugger, See debugger automation progress, 417
- BSMI mark, 217 automation test group, 498
- buffer allocation, 211 availability, 203, 456, 458
- buffers overflow, 60 buffers underflow, 60
B mark, 217
- build, 165 backdoors, 204
- built-in test (BIT), 186–187 backup , 454
- Burnstein, Ilene, 568 bad fix , 418
- business acceptance testing (BAT), 17, 450 base station controller (BSC), See radio
- business goal, 461 node controller
- BVA, See boundary value analysis base transceiver station (BTS), See radio
- node calendar time, 474 basic input-output system (BIOS), 175
- candidate set, See adaptive random testing basic
- capability maturity model (CMM), 5, interconnection tests, 197 model, 487–488
- capability tests, 197 capture the response, 399 testing, 571
- Card, David N., 432 tests, 193, 194–196
BAT, See business acceptance testing
- career path, 511–512 carry through, 508
Bayonet project, 426–428
- categories, 256–257
Bazooka project, 420–423
- categorization of errors, 433
Beck, Kent, 73
- category partition method (CPM), 256–258 behavior tests, 197
- causal analysis , See defect causal analysis
Beizer, B., 131, 110
- cause-and-effect diagram, See Ishikawa
BERT, See bit error test
- diagram beta release criteria, 436
- CBA-IPI, 553 beta testing, 435–436
- CCB, See change control board big-bang, 173

<!-- p.635 -->
INDEX
CCC mark, 217
- compatibility, 459
CE mark, 216–217
- compatibility matrix, 178 certification of COTS components, 188
- compatibility tests, 209
CFG, See control flow graph
- competent, 502
Chainsaw project, 430
- competent programmer hypothesis, 68 change control board (CCB), 178
- competitive edge, 454 change request (CR), 54, 60
- complete path, 121 changeability, 533
- complete testing, 13 characterization of test cycles , 362
- completely specified, 279 characterizing sequence (CS), 287–290
- completeness, 452, 529, 459 characterizing set, 287
- compliance check points, 563
- information, 329 check-in request form , 166
- marks, 216
Chillarege, Ram, 9
- statistics, 437 choice construction, 41
- tests, 357 choices, 256–257
- component, 158, 174, 298–299 cleanroom software engineering, 19
- component software, 174 cleanup, 346, 397, 400
- comprehensive, 502
CLI, See command line interface tests
- computation error, 135 clock time, 474
- conciseness, 529
Closed, 410
- confidentiality, 203, 458 closed boundary, 142
- configuration closed domain , 142
- management, 199 closed inequality boundary, 147–150
- management system, 80–81, 84, 551
Closed State, 330
- maximum, 194 closure error, 143, 150, 152
- minimum, 194
CMM, See capability maturity model
- tests, 209
CMM appraisal framework (CAF), 554
- conformance testing, 273
CMMI, 554–555
- considerate, 502
CMM-SE, 555
- consistency, 514, 529
CMM-SS, 555
- constraints, 258
CMM-SW, 555
- construction fault, 35 code auditor, 77
- continual improvement, 536 code review, 54
- control dominating system, 266–267 code review checklist, 58
- control flow co-existence, 533
- definition, 20, 89 coincidental correctness, 107, 261
- graph (CFG), 64, 89, 90–93 collateral damage, 71, 376, 418
- testing, 64, 89 combinatorial testing, 259
- control testing process, 574 command line interface (CLI) tests, 196
- controlled, 502, 506 commercial off-the-shelf (COTS)
- coordinated architecture, 294 component, 186 coordinating interview, 506–507
Commit State, 328
- corrective
Commitment, 560
- action, 434 commitment to perform, 553
- maintenance, 440–441 common features, 553
- measures, 419 communication, 561
- correctness, 452, 523–524 commonality, 529
- correctness of acceptance tests, 467 systems tests, 196–197
- cost, 557 communicativeness, 529
- cost of testing, 574

<!-- p.636 -->
- INDEX
COTS, See commercial off-the-self
- vendor qualification, 395 component
- Critical, 410, 502 coupling effect, 68
- Crosby, Philip, 5, 431 coverage
- cross-functionality definition, 14
- groups, 409 all path, 96–97
- tests, 204 fault, 290
- CSA mark, 216–217 matrix, 321–322
- C-Tick mark, 217 metrics, 321
- cumulative failure, 476 pairwise, 240
- CUPRIMDS, 461
PCO, 313
- current vector, 280 predicate, 100–101
- c-use, 117 state, 276, 308
- customer, 450, 463 statement, 97–98
- customer focus, 535 transition, 276, 308
- CUTE, 79
CPM, See category partition method
- cyclomatic complexity, See McCabe
CPPUnit, 73
- complexity measure cpu time, 209
- daily build, 165 cpu utilization, 211
- DART, 79
CR, See change request
- data commonality, 529 crash defects (CD), 424
- data conversion, 453–454
Create state, 345
- data conversion testing, 204 criteria
- data declarations, 296 acceptance, 451, 461
- data dominating system, 265–266 adequacy, 47
- data flow beta release, 436
- definition, 20 data flow testing, 121–124
- analysis, 109–110 dual-use variables, 226
- anomaly, 113–115 entry, 368
- graph (DFG), 64, 116–119 exit, 366
- testing, 64, 115–116, 127
FCS readiness, 437
- testing criteria, 121–124
GUI testing capability, 395
- data integrity, 453 input variables , 225
- DAVE, 129
McCall's quality, 529
- DCA, See defect causal analysis multiple-type variables, 226–227
- dd (type1) anomaly, 113–115 output variables, 225–226
- debriefing meeting, 511 path selection, 89
- debuggers, 77 path selection, 94–101
- debugging pricing , 395
- definition, 68, 77 quality, 6, 527–528
- backtracking, 69 revert and extension, 365
- brute force, 68 system integration entry, 182
- cause elimination, 69 system integration exit, 182
- goals, 569 test adequacy for GUI, 219
- heuristic, 69–70 test development, 393
- decision point, 91 test execution, 394
- decision tables , 248–252 test maintenance, 394
- Decline State, 330 test management, 394
- decrement process, 487 test results, 394
- decryption, 203 tool evaluation, 393

<!-- p.637 -->
INDEX def-clear, 122
- DMAIC, 579 defeat a test, 39
- documentation, 174, 461 defect
- documentation tests, 194, 215–216 definition, 9–10
- documented, 398 age, 442
- documenters, 77 causal analysis (DCA) , 431
- domain count, 522
- definition, 136 density, 522
- error, 64, 136–137 dynamic model, 442
- testing, 64, 137–138 management, 561–562
- dominance, 108 prevention, 60, 432, 552, 576
- dormant defect, 442 priority, 410
- DoS, See denial-of-service removal efficiency (DRE), 441
- Draft state, 345 report, 418
- DRE, See defect removal efficiency review meeting, 419
- drive the test, 399 schema, 412
- DS-tree, 285, 288 severity, 410–411
- du (type3) anomaly, 114–115 tracking system, 464
- du-path, 121 type, 429
- Duplicate, 410 arrival rate (DAR), 424
- DVT, See design verification test closed rate (DCR), 424
- dynamic analysis, 7 rejected rate (DRR), 424
- dynamic unit testing, 53, 62–64
Define (d), 114–115
- EAP, 204
Defined and referenced (R), 114–115
- easy to automate, 396
Defined but not referenced (D), 114–115
- EC, See engineering change definition clear-path, 119
- Eclat, 76 definition of maturity, 554
- ECO, See engineering change order degraded node tests, 207
- effective domains, 155
Deleted state, 346
- effectiveness of test cases, 11
Deming prize, 2
- efficacy of testing, 45
Deming, W. Edwards, 2, 4, 5
- efficiency, 524, 531 denial-of-service (DoS), 458
- efficient, 566–567 dependability, 468
- EFSM, 302–307 dependable, 508
- EGT system, 79
Deprecated state, 347
- electrical test, 176 design fault, 35
- electromagnetic emission test , 175 design verification test (DVT), 174
- electrostatic discharge (ESD) test, 175 determine the verdict, 399
- element management systems (EMS) tests, determined, 509 deterministic, 279
- EMC compliance, 216 develop testing, 569
- emission and immunity, See EMC development rework cost, 523
- compliance development test group, 498
- EMS, See element management system diagnostic test, 175, 195–196
- tests digital signature, 453
- emulators, 77 discipline, 554
- encryption, 203 distance between programs, 47
- end-to-end testing, 163 distinguishing sequence (DS), 284–287
- end-to-end validity, 183 distributed architecture, 293
- endurance, 184
DMADV, 579

<!-- p.638 -->
- INDEX engineering change (EC), 329, 437
- failure, 9, 472–473 engineering change order (ECO), 177–180
- failure containment, See degraded node enlarged domain, 148–149, 151–152
- tests entry criteria, 182
- failure intensity, 476–478, 487 entry node, 93–94, 118
- false negative, 399, 453, 502 entry point, 88
- false positive, 399, 453, 502 environmental test, 176
- fast learner, 509 equality boundary, 153–154
- fault equipment handling, 176
- definition, 9, 472–473 equivalence class, 244–245, 256
- coverage, 290 equivalence class partitioning , 244–246
- injection, 20, 68, 84 error
- management, 199 definition, 9
- seeding, 20, 45, 441–442, 447 guessing, 20, 255–256
- simulation, 20 tolerance, 529
- tolerance, 531, See also high availability
ESD, See electrostatic discharge test
- tests
Estelle, 18, 130
- based testing, 20 estimating, 559
- free program, 45
Ethernet loop back tests, 196
- FCC mark, 216–217 evaluate software quality, 576
- FCS, See first customer shipment evaluation, 562
- FCS blocker, 437 events, 291
- FCS readiness criteria , 437 exact solution, 144
- feasible exception handler routine, 61
- definition, 90 executed set, See adaptive random testing
- data flow, 126 execution status of test (EST), 420
- entry-exit path , 98 execution efficiency, 529
- path, 126, 135 execution environment, 478
- feature execution time , 209, 473
- definition, 321 exhaustive testing, 39
- tests, 204 exit criteria, 182, 366
- Feigenbaum, Armand V., 3 exit node, 93–94, 118
- finite-state machine (FSM), 18, 270–271 exit point, 88
- Finkelstein, A. C. W., 325 expandability, 529
- first customer shipment (FCS), 437 expectation, 513
- fishbone diagram, See Ishikawa diagram expectation dependent , 42
- five-C characteristics, 502 expected outcome, 15
- FLASH card, 194 exterior point, 145
- Flexibility, 525 external evaluations, 553
- Ford, Henry, 3 external test architectures, 291
- formal verification, 83 extreme point, 142
- frame relay (FR), 335 eXtreme Programming (XP), 8, 18, 22, 71,
- FrAtm, 336
- FSM, See finite-state machine
- 466, 481 full polling, 213 factorial, 19
- function, 222 factors, 236–237
- function as designed (FAD), See FAD factual approach, 537
- function as designed count, 423
FAD, 410
- function points, 380
Fagan, Michael, 54
- functional specification, 18, 56
Failed, 349
- functional testing, 20–21, 64, 222–232

<!-- p.639 -->
INDEX functional validity, 183
- IETF, 534 functionality
- impact, 429 definition, 531
- implementation under test (IUT), 291 tests, 193, 196–204
- Implement State, 328 functionally related, 230
- implications, 108 functions and training, 561
- IMSL, 222 fundamental theorem, 33
- in parameter order (IPO), 240–243 fUnit, 73
- inappropriate action, 36 inappropriate path selection, 35
Galin, D., 544
- in-circuit emulators, 77–78
Gantt chart, 389
- includes, 124
Garvin, D. A., 5, 519
- incremental, 164 generality, 529
- independent, 398
Get, 201
- independent test group, 572
GetBulk, 201
- infeasible, 90, 104, 126
GetNext, 201
- infeasible path, 107–108, 135
Gilb's technique, 521
- inferred requirements, 335 global c-use, 119
- information sharing, 514 glue, 185
- in-house training, 512 goal-oriented, 509
- initial, 569 goals, 363
- initial path vector, 280 gold standard oracle, 253
- initial state block, 285
GOST-R certification, 217
- initial vector, 280
Gotel, O. C. Z., 325
- inject faults, 107 graphical user interface (GUI)
- innovative, 509 tests, 202 inopportune input, 13 green bin, 370
- in-process metrics, 419, 446
GUI, See graphical user interface tests
- input
GUI testing capability criteria , 395
- classifier, 136 guidelines for automation, 395–396
- condition, 244 data, 106
HALT, See highly accelerated life tests
- domain, 14, 19, 64, 135, 244–245, 252,
Hamlet, R., 10 hardware independence, 529
- sequence, 279 hazards, 216
- vector, 101–102
High, 410
- inspection, 54 high availability tests, 206–207
- installability, 459–460, 533 high risk, 396
- installation procedure, 215 high-level design, 56
- instrumentation, 529 highly accelerated life tests, 177
- instrumentation code, 60
Hold, 410
- integrate testing into software life cycle, homogeneous state block, 285 homogeneous vector, 280
- integrated software management, 551
Howden, William E., 222, 253
- integration of hardware/software,
Humphrey, Watts S., 432
- See software/hardware integration hybrid analysis, 7
- integration test group, 26, 496 hypothesis, 70
- integration testing, 17, 158–159 integrity, 203, 525 ideal test, 32
- integrity checking, 454 ideal test selection, 38
- intended behavior, 19

<!-- p.640 -->
- INDEX interacting quality processes, 537
- Kohavi, Z., 288 interactive debuggers, See debuggers
- Koomen, T. and Pol, M., 556 interface
- Korat, 76 errors, 160–162
- KPAs, See key process areas integrity, 183
- LDAP, 204 stress, 183
- lead time, 556–557 intergroup coordination, 552
- leadership, 535 interior point, 145
- lean principle, 2 inter-method testing, 130–131
- learnability, 521,533 internal assessments, 553
- LED, See light emitting diode tests interoperability, 459, 526, 531
- less than perfect, 377, 461 interoperability tests, 193, 208–209
- less volatile, 396 interprocedural data flow testing, 131
- levels, 237 intersystem testing, 163
- life cycle interviewing, 507
- model, 559 intraclass testing, 130–131
- of a defect, 366–367, 409 intramethod testing, 130–131
- of an individual requirement, 323–324 intrasystem testing, 163
- of a test case, 345
Invalid , 349
- light emitting diode tests, 195 invalid input, 13, 244
- limitation of testing, 45–46 invariants, 61
- Lipton, Dick, 65 involvement of people, 536
- load and stability tests, 194
IPD-CMM, 555
- load tests, 213
IPO, See in parameter order
- local architectures, 291–292
IPSec, 204
- log the verdict, 400
IRAM safety mark, 217
- logarithmic model, 489
Irreproducible, 410
- logging and tracing tests, 198 irreproducible defects (IRD), 424
- logic fault, 34
Ishikawa diagram, 4, 431, 433–434
- loop-free path, 121
Ishikawa, Kaoru, 3–4, 433
- LOTOS, 316
ISO
- Low, 410
900 principles, 535–537
- lower tester, 292–293
9001, 535
- low-level design, 56
9001 requirements, 537–541
- low-level testing, 562
9126, 6, 521, 530–534
IUT, See implementation under test
- machine identification, See distinguishing sequence job profiling, 505
- maintainability, 457,525,531 job requisition, 504–505
- maintainable, 398
Jones, Capers, 384
- maintenance, See software maintenance junior engineers, 501
- maintenance mode, 187
JUnit, 73
- Malcolm Baldrige National Quality Award,
Juran, Joseph, 3, 431
JUSE, See Union of Japanese Scientists
- malleable, 508 and Engineers management and measurement, 575 just in time, 377
- management information base (MIB) , 200, key areas, 558, 564–565 key process areas (KPAs), 549–550
- management requirements, 538
Kitchenham, B., 5
- manually difficult, 396

<!-- p.641 -->
INDEX manufacturing view, 6, 452, 520
- monitoring defects, 419 marketing beta, 435
- monitoring test execution, 419
Martin, Robert C., 72
- test case design effectiveness, 350–351
MATLAB, 227
- test case effectiveness , 23 matrix
- test design preparedness, 349–350 coverage, 321–322
- test effort effectiveness, 23 traceability, 325, 358
- MIB, See management information base maturity, 531
- MIC mark, 217 maturity goals , 569
- milestones, 2, 53, 387 maturity
- Mills, H. D., 19, 447 level, 549–551
- mishap , 216 level 1: initial, 550
- missing control-flow path, 35 level 2: repeatable, 551
- missing paths, 21 level 3: defined, 551
- mitigating action, 434 level 4: managed, 552
- modeling test results, 347–349 level 5: optimizing, 552
- moderator, 56 maturity models, 546
- modular, 397 maturity subgoals, 569
- modularity, 529
McCabe complexity measure, 79, 108
- module, 158, 296
McCall, J. A., 523, 527, 529
- module tests, 197–198
McCall's quality
- moment of involvement, 559 criteria, 529 monitor testing process, 574 factors, 524 monitoring test execution, 22–23
MD, See message digest
- Mothra, 68 mean number of failures, 487
- motivation, 560 mean time between failures (MTBF), 177,
- MTBF, See mean time between failures
- 214, 456, 475
- MTTF, See mean time to failure mean time to failure (MTTF), 214, 475
- MTTR, See mean time to repair mean time to repair (MTTR), 214, 457, 475
- multiple-experiments, 288 measurement and analysis, 553
- Musa, John D., 10, 20, 492–493 measuring quality, 521
- mutant measuring test execution, 22–23
- definition, 65
Medium, 410
- dead, 65 memory
- equivalent, 65 carving, 211
- killable , 65 leak, 211
- killed, 65 leak detectors, 78
- stubborn, 65 usage, 209
- mutation analysis, 20, 65 utilization, 211
- mutation score , 65 mentoring, 512–513
- mutation testing, 65 merge point, 91
- mutation adequate, 65 message digest (MD), 453
- mutually beneficial, 537 message passing interface, 160
- Myers, G., 68 meticulous, 508
- NE, See network element metrics
- network analyzers, 80 spoilage, 442–443
- network element (NE), 198 test, 559–560
- network management station (NMS), 200 test effectiveness, 441
- New, 410 code review, 60
- next-state function, 277–278 coverage, 321

<!-- p.642 -->
- INDEX
NMS, See network management station
- organization process focus, 551
NOM mark, 217
- original equipment manufacturer (OEM), nondeterministic finite-state machine
- 178, 435, 451
- (NFSM), 316 orthogonal array (OA), 236–240 nonlinear predicate, 155
- orthogonal defect classification (ODC), nonterminal, 281, 285 non-testable, 46
- open system interconnection (OSI), 291 normal mode, 187
- OTS, See off-the-shelf component
NTLM, 204
- output domain , 19, 64, 233 numeric variable, 224
- output function, 277–278
NUnit, 73
- output sequence, 287–289 outstanding defects (OD), 424
OA, See orthogonal array objective of testing, 10–11
- packaging, 176 object-oriented programs, 51, 130
- packet data serving node (PDSN), 208 observable failure, 207
- pair programming, 73 observation, 271
- pairwise observers, 57
- coverage, 240
ODC, See orthogonal defect classification
- testing, 163–164, 235
OEM, See original equipment manufacturer
- validity, 183
OFF point, 145
- parametric oracle, 253 office environment, 560
- Parasoft, 110 off-the-shelf (OTS) component, 184–187
- Pareto analysis, 430–431, 433
Ohna, Taiichi, 2
- Pareto, Vilfredo, 431
OIR, See on-line insertion and removal
- Parhami, Behrooz, 9 tests partition testing, 260 omniscient debugger (ODB), See debuggers
- partition the input domain, 39
ON point, 144
- Passed, 349 on-line help, 215
- path on-line insertion and removal tests, 206
- definition, 88–89, 135
ON-OFF point, 155
- predicate, 102, 142 on-site commercial training, 512
- predicate expression, 104
Open, 410
- selection criteria, 89, 94–101 open boundary, 142
- vector, 280 open domain, 142
- PCMCIA card, 194 open inequality boundary, 150–153
- PCO
Open State, 326
- definition, 269 openfiles(), 91–92, 96
- coverage, 313 operability, 521, 529, 533
- PDCA cycle, See Shewhart cycle operation rework cost, 523
- PDU, See protocol data unit operational profile, 10, 19, 457, 482–484
- PEAP, 204 operational system testing, 186
- peer review, 552 optimization, 567, 576
- perfective maintenance, 440–441 oracle
- perfect oracle, 253 definition, 12, 45, 253
- performance characteristics, 455 gold standard, 253
- fault, 35 parametric, 253
- management, 199 perfect, 253
- monitors, 79 statistical, 253–254
- test group, 498 organization process definition, 551

<!-- p.643 -->
INDEX tests, 193, 209–210
- adequate, 47 permanent virtual connection (PVC), 335
- programming, 56 perturbation
- protocol data unit (PDU), 202, 291, analysis, 84 technique, 155
- prototyping model, 481 testing, 83–84
- PSB mark, 217
PhAge, See defect age
- public forum training, 512 phase definition, 569
- p-use, 117 plan-do-check-act (PDCA) cycle,
- push-to-talk, 209
- See Shewhart cycle
- PyUnit, 73 planned versus actual execution (PAE), 420
- QA, See quality assurance planning, 559
- QC, See quality circle point of control and observation (PCO),
- QMS, See quality management system
- See PCO
- Qualifier, 429 point-to-point protocol (PPP), 208, 238
- qualitative segments, 566 portability, 525–526, 531
- quality ports, 298–299
- assurance (QA), 499
POST, See power-on self test
- attribute, 461 post-conditions, 61
- characteristics, 6, 468, 530–531
Postponed, 410
- circle (QC), 4, 431 power cycling tests, 206
- control , 500 power-on self test (POST), 195–196
- controller, 500 precise, 508
- criteria , 6, 527–528 pre-conditions, 61
- evaluate software, 576 predicate coverage, 100–101
- factors, 6, 523–528 predicate interpretation, 103
- management group, 499 presenter, 56
- management system (QMS), 537 preventive
- McCall's criteria, 529 action, 52, 434
- McCall's factors, 524 measures, 60, 419
- measuring, 521 pricing criteria , 395
- metrics , 530 principal engineers, 501
- model, 6 prioritization
- objective, 537 a test maturity matrix, 563
- of the system, 556 of requirements, 326
- policy, 537 of test cases, 371–372
- software, 5–7, 519, 530 probability of failure-free operation, 477
- subcharacteristics, 532 procedure call interface, 159
- quantitative process management, 552 process approach, 536
- quick polling, 213 process change management, 552
- quick study, 509 product operation, 526–527
- radio access network (RAN), 208 revision, 526–527
- radio node (RN), 207 transition, 526–527
- radio node controller (RNC), 207 view, 6, 452, 520
- RADIUS, 204 program
- random testing, 10, 127, 252–254 dependent, 41
- Rao, C. R., 236 inference, 47
- RCA, See defect causal analysis mutation, 45
- reaching definitions, 131 path, See path

<!-- p.644 -->
- INDEX read-only memory (ROM), 175, 194
- reusable, 398 realization requirements, 540
- revealing criterion, 39 recognition, 515
- revert and extension criteria, 365 recordkeeper, 56
- Review State, 327, 346 recoverability, 531
- review recovery, 454
- code, See code review recruiting process, 504
- functional specification, 332 red bin , 369
- program, 575 reduced, 279–280
- requirement, 331–332 reduced domain, 147–148, 150–151
- system test plan, 356 reduced flow graph, 108
- reviewers, 56
Rees, Roderick, 9
- reward system, 513
Reference (r), 114–115
- rework-cost, 522 regression test, 17, 194, 214–215,
- robust and reliable, 397
- 404–405, 418 robustness regulatory tests, 194, 216–218
- tests, 193, 204–208 relationship building, 509
- of a system, 458 release note, 166, 216
- ROM, See read-only memory
Released state, 346–347
- root cause reliability, 456, 471–472, 524, 531
- analysis (RCA), See defect causal reliability models, 486–491
- analysis reliability tests , 177, 194, 214
- defect analysis, See defect causal analysis reliable criterion, 33, 38
- runs, 237 remedial requirements , 541
- SA, See safety assurance remote architecture, 295
- SABS mark, 217 repeatability, 396
- safety assurance (SA), 218 repeatable process, 546
- safety tests, 177 repeatable results, 546
- scaffolding, 62 replaceability, 533
- scalability reporting, 561
- of a system, 460 requirement
- test group, 498 definition, 56
- tests, 193, 210–211 engineering, 326
- schedule, 574 fault, 34
- scheduling system testing, 387 identification, 322–330
- scope of methodology , 561 inferred, See inferred requirements
- screening resume, 505–506 life-cycle, 323
- Scrum, 18, 481 management, 551
- scrupulous, 508 of a system, 36
- SDL, 18, 303 schema , 324
- secure shell (ssh), 401 traceability, 325
- security reset sequence, 278
- definition, 531
Resolved, 410
- management, 199 resource requirements , 539
- tests, 203–204 resource utilization, 209, 533
- selection criteria response time, 209
- for dual-use variables, 226 results driven, 509
- for input variables, 225 retaining testers, 511
- for multiple-type variables, 226–227 returnaverage(), 92, 97, 118
- for output variables, 225–226 reusability, 526

<!-- p.645 -->
INDEX self-documentation, 529
- hardware integration, 174 self-sufficient, 398
- source, 429 senior engineers, 501
- special training, 512 sequential computation, 91
- specification dependent, 42 service interworking, 336, 379, 390
- specification adequate , 47 serviceability, 458
- SQA, See software quality assurance
Set, 201
- SSL, 204 setup, 346, 397, 399
- stability, 533 shared memory interface, 159–160
- stability tests, 213
Shelved, 410
- stages, 568
Shewhart cycle, 2
- stakeholders, 10, 323, 409
Shewhart, Walter Andrew, 3
- standardization, 514 shifted-boundary error, 143
- standby mode, 207 shrink-wrap, 366
- start-up time, 456 silent fail-over , 207
- state coverage, 276, 308 simple, 397
- state verification, 278–279 simple network management protocol
- stateless systems, 11, 265
- (SNMP), 200–202 statement coverage, 97–98 simple path, 120
- state-oriented systems, 11, 265 simplicity, 529
- state transition, 278 simulators, 80
- state transition sequence, 273 singleton state block, 285
- static analysis, 7 singleton vector, 280
- static code analyzer, 78
SIT, See system integration testing
- static test technique, 559
Six Sigma Maturity Model, 579
- static unit testing, 53
SNMP, See simple network management
- statistical oracle, 253 protocol statistical quality control (SQC), 2, 577 soft handoffs, 212
- statistical testing, 493 softer handoffs, 212
- Stinger project , 425–426 software
- stop testing, 43 acquisition, 554
- stories, 466–467 configuration management, See
- story, 71 configuration management system stress tests, 193, 211–213 efficiency, 529
- stress the system, 456 engineering institute (SEI), 547
- strictly includes, 124 image, 165
- strongly connected, 280 inspection support, 78
- structural testing, 20–21 maintenance, 440
- structure, 554 module, See module
- stubs, 62 process, 546
- subdomain, 39, 136, 244 product engineering, 552
- Submit State, 326 project planning, 551
- subroutine arguments, 229 project tracking, 551
- substructure, 229 quality, 5–7, 519, 530
- subsystem, 158 quality assurance (SQA), 551
- suitability, 531 quality assurance (SQA) group, 499
- supplier, 464 quality management, 552
- sustaining reliability, 10, 477–480
- phase, 439–440 subcontract management, 551
- test engineers, 440 system independence, 529
- test group, 498

<!-- p.646 -->
- INDEX
Swanson, E. B., 440
- test architectures, 291–295
Symstra, 76
- test automation,
Synergetic, 508
- benefits, 24–26 system
- design characteristics, 397 definition, 158
- infrastructure, 400–401 approach, 536
- practices, 401 evolves, 325
- structure, 399 integration group, 162
- tools, 392–395, 405 integration test plan, 180–184
- test beds allocation, 416 integration testing (SIT), 158, 164–173
- test case, 22, 300–302 resolution tests, 197
- test case creation effort, 384–385 test automation, 391–392
- test case dependency, 274 test execution, 408
- test case design yield (TCDY), 350 test group, 26, 497
- test case escapes, 420 test plan, 356
- test case escaped (TCE), 23, 350, 352 test team, 500
- test case execution effort, 385 testing (ST), 17
- test case library, 401 testing entry criteria, 368
- test case life cycle, See life cycle of a test under test (SUT), 269, 274
- case systematic error, 433
- test case scheduler, 274 systematized, 508
- test case schema, 346 systemic requirements , 537
- test case verdicts, 299–300 system-level
- test case validation, 258 fault injection testing, 185
- test case verification, 352 testing, See system testing
- test cases allocation, 416 test coordinate procedures, 292–293 tactful, 509
- test coordination, 15 tactically, 73
- test coverage analyzer, 78 tactics, 509
- test cycle, 362
Taguchi, Genichi, 236
- test data, 36, 230
Tailoring, 185
- test data generator, 78–79
Target, 429
- test design, 22 taxonomy of system tests, 192–193
- test design factors, 321
TCDY, See test case design yield
- test design process, 345–347
TCE, See test case escaped
- test development criteria, 393
TDD, See test driven development
- test driven development (TDD), 22, 71 team building, 513–515
- test driver, 62 team player, 508
- test effort estimation, 377 technical
- test environment, 358–361, 514–515, 560 beta, 435
- test execution, 347, 364 leaders , 501
- test execution criteria, 394 training program, 573
- test execution rate, 417 technology change management, 552
- test execution strategy, 361 tenacious, 509
- test factory, 346 terminal node, 281
- test groups, 496 terminal state block, 285
- test harness, 79 test (sub)group, 335
- test input, 101–106, 244–245 test adequacy, See adequacy of testing
- test levels, 16–18 criteria for GUI, 219
- test maintenance criteria, 394 test approach, 357
- test management criteria, 394

<!-- p.647 -->
INDEX test managers, 500–501
- Theory of test maturity model (TMM), 6, 568–577
- Goodenough and Gerhart, 32–37 test measurement program, 575
- Gourlay, 39–42 test method, 42
- Weyuker and Ostrand, 37–39 test milestones , 387
- thermal test, 176 test objective, 14, 22, 345
- thorough, 508 test objective identification, 334–335
- thorough test, 33 test oracle, See oracle
- throughput, 209 test plan, 21
- tidy, 508 test plan for system integration, See system
- tilted-boundary error, 143 integration test plan time behavior, 533 test planning process, 570
- timeliness, 458 test platform, 400
- TLS, 204 test predicate, 36
- TMM, See test maturity model test process improvement (TPI), 6,
- TMP, 294
- TMPDU, 294 test process management, 562
- tool evaluation criteria, 393 test process optimization, 577
- tools, 401 test purpose, See test objective
- top-down, 167–170 test report, 16, 438–439
- total quality control (TQC), 3 test result schema, 348
- total quality management (TQM), 236 test result criteria, 394
- TPI, See test process improvement test selection criterion, 146–154
- Traceability, 529 test selection procedure, 369
- traffic generators, 80 test space, 486
- training, 512, 529 test specification technique, 559
- training program, 551 test steps, 22, 346, 397
- transcendental view, 5, 452, 519–520 test strategy, 558
- transfer sequence, 278 test suite
- transition coverage, 276, 308 definition, 335
- transition tour, 273–276
FrAtm, 342
- Trap, 201 schema , 348
- Trigger, 429 structure, 358
- trivially valid, 38 test system, 274
- troubleshooting guide, 70, 216, 437 test team organization, 26
- trustworthy, 508 test tools, 24–26, 560
- TSL, 256, 258 test vector, See test data
- TTCN-3, 256, 295–302 test verdict, 15
- TTLS, 204 testability, 525, 533
- types of interfaces, 159 testable requirements, 331
- UAT, See user acceptance testing testbed, See test environment
- UIO sequence, 279–284 tester-developer ratio, 497
- UIO tree, 280–281 test first, 71
- UML, See unified modeling language testing activities, 14–16
- Undefine (u), 114–115 testing and test control notation,
- Undefined (U), 114–115
- See TTCN-3
- Understandability, 521, 533 testing effort, 574
- unified modeling language (UML), 481 testing system, 40
- Union of Japanese Scientists and Engineers testing theory, 31
- (JUSE), 2 testware management, 562

<!-- p.648 -->
- INDEX unique input/output (UIO) sequence,
- version , 165
- See UIO sequence version control, 80–81 unit testing, 16, 51–53
- Vinter, D., 322
Untested, 348–349
- Virus, 459
Updated state, 346–347
- Visionary, 509
Upgradability, 459–460
- V-model, 16 upgrade/downgrade tests, 195
- Wait, 410 upper tester, 292–293
- waiting time, 209 ur (type2) anomaly, 114–115
- walkthrough, 54 usability, 455, 521, 525, 531
- Waterfall model, 18, 481 usability testing, 202
- web-based application, 461 usage profile, See operational profile
- white bin, 370 use space, 486
- white-box testing, 20–21, 163 user, 450
- wireless data network, 207–208 user acceptance testing (UAT), 17, 450
- w-method, 287 user manuals, 215
- worm, 459 user view, 6, 452, 520
- wrapper, 185 valid criterion, 33, 38
- written communication, 508 valid input, 13, 244
- w-set, 287–288 validation, 7–8
- XP, See eXtreme Programming value-based view, 6, 452, 520–521
- xUnit, 73
VCCI mark, 217 vector perturbation, 280
- yellow bin, 369 vendor qualification criteria, 395
- Yourdon, Edward, 54 verbal communication, 509 verification, 7–8
- Z, 18, 256, 258 verification sequence, 278
- zero-day attack, 203
Verification State, 329
- zero-defect, 377 verifying implementation, 553
