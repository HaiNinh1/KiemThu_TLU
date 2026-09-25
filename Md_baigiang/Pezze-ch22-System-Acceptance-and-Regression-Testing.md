# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 22: System Acceptance and Regression Testing

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 439–460 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.439 -->

### Chapter 22

## System, Acceptance, and

## Regression Testing
System testing can be considered a final step in integration testing, but encompassing systemwide properties against a system specification. Acceptance testing abandons specifications in favor of users, and measures how the final system meets users' expectations. Regression testing checks for faults introduced during evolution.

#### Required Background
- Chapter 4
The concepts of dependability, reliability, availability and mean time to failure are important for understanding the difference between system and acceptance testing.
- Chapter 17
Generating reusable scaffolding and test cases is a foundation for regression testing. Some knowledge about the scaffolding and test case generation problem, though not strictly required, may be useful for understanding regression testing problems.

#### Overview
System, acceptance, and regression testing are all concerned with the behavior of a software system as a whole, but they differ in purpose.
System testing is a check of consistency between the software system and its specification (it is a verification activity). Like unit and integration testing, system testing is primarily aimed at uncovering faults, but unlike testing activities at finer granularity levels, system testing focuses on system-level properties. System testing together with acceptance testing also serves an important role in assessing whether a product can be

<!-- p.440 -->
System, Acceptance, and Regression Testing

#### System, Acceptance, and Regression Testing
System test
- Acceptance test
- Regression test
Checks against requirements
- Checks suitability for user
- Rechecks test cases passed by specifications
- needs previous production versions
Performed by development
- Performed by test group with
- Performed by development test group
- user involvement test group
Verifies correctness and com-
- Validates usefulness and satis-
- Guards against unintended pletion of the product
- faction with the product changes released to customers, which is distinct from its role in exposing faults to be removed to improve the product.
- Flaws in specifications and in development, as well as changes in users' expectations, may result in products that do not fully meet users' needs despite passing system tests. Acceptance testing, as its name implies, is a validation activity aimed primarily at the acceptability of the product, and it includes judgments of actual usefulness and usability rather than conformance to a requirements specification.
- Regression testing is specialized to the problem of efficiently checking for unintended effects of software changes. New functionality and modification of existing code may introduce unexpected interactions and lead latent faults to produce failures not experienced in previous releases.

#### System Testing
The essential characteristics of system testing are that it is comprehensive, based on a specification of observable behavior, and independent of design and implementation decisions. System testing can be considered the culmination of integration testing, and passing all system tests is tantamount to being complete and free of known bugs. The system test suite may share some test cases with test suites used in integration and even unit testing, particularly when a thread-based or spiral model of development has been taken and subsystem correctness has been tested primarily through externally visible features and behavior. However, the essential characteristic of independence implies that test cases developed in close coordination with design and implementation may be unsuitable. The overlap, if any, should result from using system test cases early, rather than reusing unit and integration test cases in the system test suite.
- Independence in system testing avoids repeating software design errors in test design. This danger exists to some extent at all stages of development, but always in trade for some advantage in designing effective test cases based on familiarity with the software design and its potential pitfalls. The balance between these considerations shifts at different levels of granularity, and it is essential that independence take priority at some level to obtain a credible assessment of quality.
- In some organizations, responsibility for test design and execution shifts at a discrete point from the development team to an independent verification and validation team that is organizationally isolated from developers. More often the shift in empha-

<!-- p.441 -->
- System Testing sis is gradual, without a corresponding shift in responsible personnel.
Particularly when system test designers are developers or attached to the development team, the most effective way to ensure that the system test suite is not unduly influenced by design decisions is to design most system test cases as early as possible.
Even in agile development processes, in which requirements engineering is tightly interwoven with development, it is considered good practice to design test cases for a new feature before implementing the feature. When the time between specifying a feature and implementing it is longer, early design of system tests facilitates risk-driven strategies that expose critical behaviors to system test cases as early as possible, avoiding unpleasant surprises as deployment nears.
For example, in the (imaginary) Chipmunk development of Web-based purchasing, some questions were raised during requirements specification regarding the point at which a price change becomes effective. For example, if an item's catalog price is raised or lowered between the time it is added to the shopping cart and the time of actual purchase, which price is the customer charged? The requirement was clarified and documented with a set of use cases in which outcomes of various interleavings of customer actions and price changes were specified, and each of these scenarios became a system test case specification. Moreover, since this was recognized as a critical property with many opportunities for failure, the system architecture and build-plan for the
Chipmunk Web presence was structured with interfaces that could be artificially driven through various scenarios early in development, and with several of the system test scenarios simulated in earlier integration tests.
The appropriate notions of thoroughness in system testing are with respect to the system specification and potential usage scenarios, rather than code or design. Each feature or specified behavior of the system should be accounted for in one or several test cases. In addition to facilitating design for test, designing system test cases together with the system requirements specification document helps expose ambiguity and refine specifications.
The set of feature tests passed by the current partial implementation is often used as a gauge of progress. Interpreting a count of failing feature-based system tests is discussed in Chapter 20, Section 20.6.
Additional test cases can be devised during development to check for observable symptoms of failures that were not anticipated in the initial system specification. They may also be based on failures observed and reported by actual users, either in acceptance testing or from previous versions of a system. These are in addition to a thorough specification-based test suite, so they do not compromise independence of the quality assessment.
Some system properties, including performance properties like latency between an event and system response and reliability properties like mean time between failures, are inherently global. While one certainly should aim to provide estimates of these properties as early as practical, they are vulnerable to unplanned interactions among parts of a complex system and its environment. The importance of such global properties is therefore magnified in system testing.

<!-- p.442 -->
System, Acceptance, and Regression Testing
- Global properties like performance, security, and safety are difficult to specify precisely and operationally, and they depend not only on many parts of the system under test, but also on its environment and use. For example, U.S. HIPAA regulations governing privacy of medical records require appropriate administrative, technical, and physical safeguards to protect the privacy of health information, further specified as follows:
- Implementation specification: safeguards. A covered entity must reason- ably safeguard protected health information from any intentional or unin- tentional use or disclosure that is in violation of the standards, implemen- tation specifications or other requirements of this subpart. [Uni00, sec.
- 164.530(c)(2)]
- It is unlikely that any precise operational specification can fully capture the HIPAA requirement as it applies to an automated medical records system. One must consider the whole context of use, including, for example, which personnel have access to the system and how unauthorized personnel are prevented from gaining access.
- Some global properties may be defined operationally, but parameterized by use.
For example, a hard-real-time system must meet deadlines, but cannot do so in a completely arbitrary environment; its performance specification is parameterized by event frequency and minimum inter-arrival times. An e-commerce system may be expected to provide a certain level of responsiveness up to a certain number of transactions per second and to degrade gracefully up to a second rate. A key step is identifying the
"operational envelope" of the system, and testing both near the edges of that envelope (to assess compliance with specified goals) and well beyond it (to ensure the system degrades or fails gracefully). Defining borderline and extreme cases is logically part of requirements engineering, but as with precise specification of features, test design often reveals gaps and ambiguities.
- Not all global properties will be amenable to dynamic testing at all, at least in the conventional sense. One may specify a number of properties that a secure computer system should have, and some of these may be amenable to testing. Others can be addressed only through inspection and analysis techniques, and ultimately one does not trust the security of a system at least until an adversarial team has tried and failed to subvert it. Similarly, there is no set of test cases that can establish software safety, in part because safety is a property of a larger system and environment of which the software is only part. Rather, one must consider the safety of the overall system, and assess aspects of the software that are critical to that overall assessment. Some but not all of those claims may be amenable to testing.
- Testing global system properties may require extensive simulation of the execution environment. Creating accurate models of the operational environment requires substantial human resources, and executing them can require substantial time and machine resources. Usually this implies that "stress" testing is a separate activity from frequent repetition of feature tests. For example, a large suite of system test cases might well run each night or several times a week, but a substantial stress test to measure robust performance under heavy load might take hours to set up and days or weeks to run.
- A test case that can be run automatically with few human or machine resources should generally focus on one purpose: to make diagnosis of failed test executions as

<!-- p.443 -->
- Acceptance Testing

#### Unit, Integration, and System Testing
- Unit Test
- Integration Test
- System Test
Test cases
- module specifications architecture and design requirements specificaderived from
- specifications tion
Visibility
- all the details of the code some details of the code, no details of the code required
- mainly interfaces
Scaffolding
- Potentially complex, to
- Depends on architecture
- Mostly limited to test required
- simulate the activation and integration order.
oracles, since the whole environment
- (drivers),
- Modules and subsystems system should not re- the modules called by can be incrementally quire additional drivers the module under test integrated to reduce need or stubs to be executed.
- (stubs) and test oracles for drivers and stubs.
- Sometimes includes a simulated execution environment
- (e.g., for embedded systems).
Focus on
- behavior of individual module integration and system functionality modules interaction clear and simple as possible. Stress testing alters this: If a test case takes an hour to set up and a day to run, then one had best glean as much information as possible from its results. This includes monitoring for faults that should, in principle, have been found and eliminated in unit and integration testing, but which become easier to recognize in a stress test (and which, for the same reason, are likely to become visible to users).
For example, several embedded system products ranging from laser printers to tablet computers have been shipped with slow memory leaks that became noticeable only after hours or days of continuous use. In the case of the tablet PC whose character recognition module gradually consumed all system memory, one must wonder about the extent of stress testing the software was subjected to.

#### Acceptance Testing
The purpose of acceptance testing is to guide a decision as to whether the product in its current state should be released. The decision can be based on measures of the product or process. Measures of the product are typically some inference of dependability based on statistical testing. Measures of the process are ultimately based on comparison to experience with previous products.
Although system and acceptance testing are closely tied in many organizations, fundamental differences exist between searching for faults and measuring quality. Even when the two activities overlap to some extent, it is essential to be clear about the

<!-- p.444 -->
System, Acceptance, and Regression Testing distinction, in order to avoid drawing unjustified conclusions.
- Quantitative goals for dependability, including reliability, availability, and mean time between failures, were introduced in Chapter 4. These are essentially statistical measures and depend on a statistically valid approach to drawing a representative sample of test executions from a population of program behaviors. Systematic testing, which includes all of the testing techniques presented heretofore in this book, does not draw statistically representative samples. Their purpose is not to fail at a "typical"
rate, but to exhibit as many failures as possible. They are thus unsuitable for statistical testing.
- The first requirement for valid statistical testing is a precise definition of what is being measured and for what population. If system operation involves transactions, each of which consists of several operations, a failure rate of one operation in a thousand is quite different from a failure rate of one transaction in a thousand. In addition, the failure rate may vary depending on the mix of transaction types, or the failure rate may be higher when one million transactions occur in an hour than when the same transactions are spread across a day. Statistical modeling therefore necessarily involves construction of a model of usage, and the results are relative to that model.
- Suppose, for example, that a typical session using the Chipmunk Web sales facility consists of 50 interactions, the last of which is a single operation in which the credit card is charged and the order recorded. Suppose the Chipmunk software always operates flawlessly up to the point that a credit card is to be charged, but on half the attempts it charges the wrong amount. What is the reliability of the system? If we count the fraction of individual interactions that are correctly carried out, we conclude that only one operation in 100 fails, so the system is 99% reliable. If we instead count entire sessions, then it is only 50% reliable, since half the sessions result in an improper credit card charge.
- Statistical models of usage, or operational profiles, may be available from measureoperational profile ment of actual use of prior, similar systems. For example, use of a current telephone handset may be a reasonably good model of how a new handset will be used. Good models may also be obtained in embedded systems whose environment is primarily made up of predictable devices rather than unpredictable humans. In other cases one cannot justify high confidence in a model, but one can limit the uncertainty to a small number of parameters. One can perform sensitivity testing to determine which pasensitivity testing rameters are critical. Sensitivity testing consists of repeating statistical tests while systematically varying parameters to note the effect of each parameter on the output. A particular parameter may have little effect on outcomes over the entire range of plausible values, or there may be an effect that varies smoothly over the range. If the effect of a given parameter is either large or varies discontinuously (e.g., performance falls precipitously when system load crosses some threshold), then one may need to make distinct predictions for different value ranges.
- A second problem faced by statistical testing, particularly for reliability, is that it may take a very great deal of testing to obtain evidence of a sufficient level of reliability. Consider that a system that executes once per second, with a failure rate of one execution in a million, or 99.9999% reliability, fails about 31 times each year; this may require a great testing effort and still not be adequate if each failure could result in death or a lawsuit. For critical systems, one may insist on software failure rates that are

<!-- p.445 -->
- Usability an insignificant fraction of total failures. For many other systems, statistical measures of reliability may simply not be worth the trouble.
A less formal, but frequently used approach to acceptance testing is testing with users. An early version of the product is delivered to a sample of users who provide feedback on failures and usability. Such tests are often called alpha and beta tests.
- alpha and beta test
The two terms distinguish between testing phases. Often the early or alpha phases are performed within the developing organization, while the later or beta phases are performed at users' sites.
In alpha and beta testing, the user sample determines the operational profile. A good sample of users should include representatives of each distinct category of users, grouped by operational profile and significance. Suppose, for example, Chipmunk plans to provide Web-based sales facilities to dealers, industrial customers, and individuals. A good sample should include both users from each of those three categories and a range of usage in each category. In the industrial user category, large customers who frequently issue complex orders as well as small companies who typically order a small number of units should be represented, as the difference in their usage may lead to different failure rates. We may weigh differently the frequency of failure reports from dealers and from direct customers, to reflect either the expected mix of usage in the full population or the difference in consequence of failure.

#### Usability
A usable product is quickly learned, allows users to work efficiently, and is pleasant to use. Usability involves objective criteria such as the time and number of operations required to perform tasks and the frequency of user error, in addition to the overall, subjective satisfaction of users.
For test and analysis, it is useful to distinguish attributes that are uniquely associated with usability from other aspects of software quality (dependability, performance, security, etc.). Other software qualities may be necessary for usability; for example, a program that often fails to satisfy its functional requirements or that presents security holes is likely to suffer poor usability as a consequence. Distinguishing primary usability properties from other software qualities allows responsibility for each class of properties to be allocated to the most appropriate personnel, at the most cost-effective points in the project schedule.
Even if usability is largely based on user perception and thus is validated based on user feedback, it can be verified early in the design and through the whole software life cycle. The process of verifying and validating usability includes the following main steps:
Inspecting specifications with usability checklists. Inspection provides early feedback on usability.
Testing early prototypes with end users to explore their mental model (exploratory test), evaluate alternatives (comparison test), and validate software usability. A prototype for early assessment of usability may not include any functioning soft-

<!-- p.446 -->
System, Acceptance, and Regression Testing
- ware; a cardboard prototype may be as simple as a sequence of static images presented to users by the usability tester.
Testing incremental releases with both usability experts and end users to monitor
- progress and anticipate usability problems.
System and acceptance testing that includes expert-based inspection and testing, user-
- based testing, comparison testing against competitors, and analysis and checks often done automatically, such as a check of link connectivity and verification of browser compatibility.
- User-based testing (i.e., testing with representatives of the actual end-user population) is particularly important for validating software usability. It can be applied at different stages, from early prototyping through incremental releases of the final system, and can be used with different goals: exploring the mental model of the user, evaluating design alternatives, and validating against established usability requirements and standards.
- The purpose of exploratory testing is to investigate the mental model of end users.
It consists of asking users about their approach to interactions with the system. For exploratory testing example, during an exploratory test for the Chipmunk Web presence, we may provide users with a generic interface for choosing the model they would like to buy, in order to understand how users will interact with the system. A generic interface could present information about all laptop computer characteristics uniformly to see which are examined first by the sample users, and thereby to determine the set of characteristics that should belong to the summary in the menu list of laptops. Exploratory test is usually performed early in design, especially when designing a system for a new target population.
- The purpose of comparison testing is evaluating options. It consists of observing user reactions to alternative interaction patterns. During comparison test we can, for example, provide users with different facilities to assemble the desired Chipmunk laptop configuration, and to identify patterns that facilitate users' interactions. Comparison test is usually applied when the general interaction patterns are clear and need to be refined. It can substitute for exploratory testing if initial knowledge about target users is sufficient to construct a range of alternatives, or otherwise follows exploratory testing.
- The purpose of validation testing is assessing overall usability. It includes identifying difficulties and obstacles that users encounter while interacting with the system, as well as measuring characteristics such as error rate and time to perform a task.
- A well-executed design and organization of usability testing can produce results that are objective and accurately predict usability in the target user population. The usability test design includes selecting suitable representatives of the target users and organizing sessions that guide the test toward interpretable results. A common approach is divided into preparation, execution, and analysis phases. During the preparation phase, test designers define the objectives of the session, identify the items to be tested, select a representative population of end users, and plan the required actions. During execution, users are monitored as they execute the planned actions in a controlled envi-

<!-- p.447 -->
- Usability ronment. During analysis, results are evaluated, and changes to the software interfaces or new testing sessions are planned, if required.
Each phase must be carefully executed to ensure success of the testing session.
User time is a valuable and limited resource. Well-focused test objectives should not be too narrow, to avoid useless waste of resources, nor too wide, to avoid scattering resources without obtaining useful data. Focusing on specific interactions is usually more effective than attempting to assess the usability of a whole program at once.
For example, the Chipmunk usability test team independently assesses interactions for catalog browsing, order definition and purchase, and repair service.
The larger the population sample, the more precise the results, but the cost of very large samples is prohibitive; selecting a small but representative sample is therefore critical. A good practice is to identify homogeneous classes of users and select a set of representatives from each class. Classes of users depend on the kind of application to be tested and may be categorized by role, social characteristics, age, and so on. A typical compromise between cost and accuracy for a well-designed test session is five users from a unique class of homogeneous users, four users from each of two classes, or three users for each of three or more classes. Questionnaires should be prepared for the selected users to verify their membership in their respective classes. Some approaches also assign a weight to each class, according to their importance to the business. For example, Chipmunk can identify three main classes of users: individual, business, and education customers. Each of the main classes is further divided. Individual customers are distinguished by education level; business customers by role; and academic customers by size of the institution. Altogether, six putatively homogeneous classes are obtained: Individual customers with and without at least a bachelor degree, managers and staff of commercial customers, and customers at small and large education institutions.
Users are asked to execute a planned set of actions that are identified as typical uses of the tested feature. For example, the Chipmunk usability assessment team may ask users to configure a product, modify the configuration to take advantage of some special offers, and place an order with overnight delivery.
Users should perform tasks independently, without help or influence from the testing staff. User actions are recorded, and comments and impressions are collected with a post-activity questionnaire. Activity monitoring can be very simple, such as recording sequences of mouse clicks to perform each action. More sophisticated monitoring can include recording mouse or eye movements. Timing should also be recorded and may sometimes be used for driving the sessions (e.g., fixing a maximum time for the session or for each set of actions).
An important aspect of usability is accessibility to all users, including those with disabilities. Accessibility testing is legally required in some application domains. For example, some governments impose specific accessibility rules for Web applications of public institutions. The set of Web Content Accessibility Guidelines (WCAG) defined by the World Wide Web Consortium are becoming an important standard reference.
The WCAG guidelines are summarized in the sidebar on page 426.

<!-- p.448 -->
System, Acceptance, and Regression Testing

#### Web Content Accessibility Guidelines (WCAG)a
1. Provide equivalent alternatives to auditory and visual content that convey essentially the same function or purpose.
2. Ensure that text and graphics are understandable when viewed without color.
3. Mark up documents with the proper structural elements, controlling presentation with style sheets rather than presentation elements and attributes.
4. Use markup that facilitates pronunciation or interpretation of abbreviated or foreign text.
5. Ensure that tables have necessary markup to be transformed by accessible browsers and other user agents.
6. Ensure that pages are accessible even when newer technologies are not supported or are turned off.
7. Ensure that moving, blinking, scrolling, or auto-updating objects or pages may be paused or stopped.
8. Ensure that the user interface, including embedded user interface elements, follows principles of accessible design: device-independent access to functionality, keyboard operability, self-voicing, and so on.
9. Use features that enable activation of page elements via a variety of input devices.
10. Use interim accessibility so that assisting technologies and older browsers will operate correctly.
11. Where technologies outside of W3C specifications is used (e.g, Flash), provide alternative versions to ensure accessibility to standard user agents and assistive technologies (e.g., screen readers).
12. Provide context and orientation information to help users understand complex pages or elements.
13. Provide clear and consistent navigation mechanisms to increase the likelihood that a person will find what they are looking for at a site.
14. Ensure that documents are clear and simple, so they may be more easily understood.
aExcerpted and adapted from Web Content Accessibility Guidelines 1.0, W3C Recommendation 5-May
1999; used by permission. The current version is distributed by W3C at http://www.w3.org/TR/
WAI-WEBCONTENT.

<!-- p.449 -->
- Regression Testing

#### Regression Testing
When building a new version of a system (e.g., by removing faults, changing or adding functionality, porting the system to a new platform, or extending interoperability), we may also change existing functionality in unintended ways. Sometimes even small changes can produce unforeseen effects that lead to new failures. For example, a guard added to an array to fix an overflow problem may cause a failure when the array is used in other contexts, or porting the software to a new platform may expose a latent fault in creating and modifying temporary files.
When a new version of software no longer correctly provides functionality that should be preserved, we say that the new version regresses with respect to former versions. The nonregression of new versions (i.e., preservation of functionality), is a basic quality requirement. Disciplined design and development techniques, including precise specification and modularity that encapsulates independent design decisions, improves the likelihood of achieving nonregression. Testing activities that focus on regression problems are called (non) regression testing. Usually "non" is omitted and we commonly say regression testing.
A simple approach to regression testing consists of reexecuting all test cases designed for previous versions. Even this simple retest all approach may present nontriv-
- retest all ial problems and costs. Former test cases may not be reexecutable on the new version without modification, and rerunning all test cases may be too expensive and unnecessary. A good quality test suite must be maintained across system versions.
Changes in the new software version may impact the format of inputs and outputs, and test cases may not be executable without corresponding changes. Even simple
- test case maintenance modifications of the data structures, such as the addition of a field or small change of data types, may invalidate former test cases, or outputs comparable with the new ones.
Moreover, some test cases may be obsolete, since they test features of the software that have been modified, substituted, or removed from the new version.
Scaffolding that interprets test case specifications, rather than fully concrete test data, can reduce the impact of input and output format changes on regression testing, as discussed in Chapter 17. Test case specifications and oracles that capture essential correctness properties, abstracting from arbitrary details of behavior, likewise reduce the likelihood that a large portion of a regression test suite will be invalidated by a minor change.
High-quality test suites can be maintained across versions by identifying and removing obsolete test cases, and by revealing and suitably marking redundant test cases.
Redundant cases differ from obsolete, being executable but not important with respect to the considered testing criteria. For example, test cases that cover the same path are mutually redundant with respect to structural criteria, while test cases that match the same partition are mutually redundant with respect to functional criteria. Redundant test cases may be introduced in the test suites due to concurrent work of different test designers or to changes in the code. Redundant test cases do not reduce the overall effectiveness of tests, but impact on the cost-benefits trade-off: They are unlikely to reveal faults, but they augment the costs of test execution and maintenance. Obsolete test cases are removed because they are no longer useful, while redundant test cases are kept because they may become helpful in successive versions of the software.

<!-- p.450 -->
System, Acceptance, and Regression Testing
- Good test documentation is particularly important. As we will see in Chapter 24, test specifications define the features to be tested, the corresponding test cases, the inputs and expected outputs, as well as the execution conditions for all cases, while reporting documents indicate the results of the test executions, the open faults, and their relation to the test cases. This information is essential for tracking faults and for identifying test cases to be reexecuted after fault removal.

#### Regression Test Selection Techniques
Even when we can identify and eliminate obsolete test cases, the number of tests to be reexecuted may be large, especially for legacy software. Executing all test cases for large software products may require many hours or days of execution and may depend on scarce resources such as an expensive hardware test harness. For example, some mass market software systems must be tested for compatibility with hundreds of different hardware configurations and thousands of drivers. Many test cases may have been designed to exercise parts of the software that cannot be affected by the changes in the version under test. Test cases designed to check the behavior of the file management system of an operating system is unlikely to provide useful information when reexecuted after changes of the window manager. The cost of reexecuting a test suite can be reduced by selecting a subset of test cases to be reexecuted, omitting irrelevant test cases or prioritizing execution of subsets of the test suite by their relation to changes.
- Test case prioritization orders frequency of test case execution, executing all of them eventually but reducing the frequency of those deemed least likely to reveal faults by some criterion. Alternate execution is a variant on prioritization for environments with frequent releases and small incremental changes; it selects a subset of regression test cases for each software version. Prioritization can be based on the specification and code-based regression test selection techniques described later in this chapter. In addition, test histories and fault-proneness models can be incorporated in prioritization schemes. For example, a test case that has previously revealed a fault in a module that has recently undergone change would receive a very high priority, while a test case that has never failed (yet) would receive a lower priority, particularly if it primarily concerns a feature that was not the focus of recent changes.
- Regression test selection techniques are based on either code or specifications.
Code-based selection techniques select a test case for execution if it exercises a portion of the code that has been modified. Specification-based criteria select a test case for execution if it is relevant to a portion of the specification that has been changed. Codebased regression test techniques can be supported by relatively simple tools. They work even when specifications are not properly maintained. However, like code-based test techniques in general, they do not scale well from unit testing to integration and system testing. In contrast, specification-based criteria scale well and are easier to apply to changes that cut across several modules. However, they are more challenging to automate and require carefully structured and well-maintained specifications.
- Among code-based test selection techniques, control-based techniques rely on a record of program elements executed by each test case, which may be gathered from

<!-- p.451 -->
- Regression Test Selection Techniques an instrumented version of the program. The structure of the new and old versions of the program are compared, and test cases that exercise added, modified, or deleted elements are selected for reexecution. Different criteria are obtained depending on the program model on which the version comparison is based (e.g., control flow or data flow graph models).
Control flow graph (CFG) regression techniques are based on the differences between the CFGs of the new and old versions of the software.
- Let us consider, for control flow graph (CFG)
example, the C function cgi decode from Chapter 12. Figure 22.1 shows the original
- regression test function as presented in Chapter 12, while Figure 22.2 shows a revison of the program.
We refer to these two versions as 1.0 and 2.0, respectively. Version 2.0 adds code to fix a fault in interpreting hexadecimal sequences '%xy'. The fault was revealed by testing version 1.0 with input terminated by an erroneous subsequence '%x', causing version 1.0 to read past the end of the input buffer and possibly overflow the output buffer. Version 2.0 contains a new branch to map the unterminated sequence to a question mark.
Let us consider all structural test cases derived for cgi decode in Chapter 12, and assume we have recorded the paths exercised by the different test cases as shown in
Figure 22.3. Recording paths executed by test cases can be done automatically with modest space and time overhead, since what must be captured is only the set of program elements exercised rather than the full history.
CFG regression testing techniques compare the annotated control flow graphs of the two program versions to identify a subset of test cases that traverse modified parts of the graphs. The graph nodes are annotated with corresponding program statements, so that comparison of the annotated CFGs detects not only new or missing nodes and arcs, but also nodes whose changed annotations correspond to small, but possibly relevant, changes in statements.
The CFG for version 2.0 of cgi decode is given in Figure 22.4. Differences between version 2.0 and 1.0 are indicated in gray. In the example, we have new nodes, arcs and paths. In general, some nodes or arcs may be missing (e.g., when part of the program is removed in the new version), and some other nodes may differ only in the annotations (e.g., when we modify a condition in the new version).
CFG criteria select all test cases that exercise paths through changed portions of the CFG, including CFG structure changes and node annotations. In the example, we would select all test cases that pass through node D and proceed toward node G and all test cases that reach node L, that is, all test cases except TC1. In this example, the criterion is not very effective in reducing the size of the test suite because modified statements affect almost all paths.
If we consider only the corrective modification (nodes X and Y), the criterion is more effective. The modification affects only the paths that traverse the edge between
D and G, so the CFG regression testing criterion would select only test cases traversing those nodes (i.e., TC2, TC3, TC4, TC5, TC8 and TC9). In this case the size of the test suite to be reexecuted includes two-thirds of the test cases of the original test suite.
In general, the CFG regression testing criterion is effective only when the changes affect a relatively small subset of the paths of the original program, as in the latter case.
It becomes almost useless when the changes affect most paths, as in version 2.0.
Data flow (DF) regression testing techniques select test cases for new and modi-

<!-- p.452 -->
System, Acceptance, and Regression Testing
- #include "hex values.h"
- /**
- Translate a string from the CGI encoding to plain ascii text.
- *
- '+' becomes space, %xx becomes byte with hex value xx,
- * other alphanumeric characters map to themselves.
- *
- Returns 0 for success, positive for erroneous input
- *
- 1 = bad hexadecimal digit
- */ int cgi decode(char *encoded, char *decoded) { char *eptr = encoded;
char *dptr = decoded;
int ok=0;
while (*eptr) { char c;
c = *eptr;
if (c == '+') {
- /* Case 1: '+' maps to blank */
- *dptr = ' ';
- } else if (c == '%') { /* Case 2: '%xx' is hex for character xx */ digit high = Hex Values[*(++eptr)]; /* note illegal => -1 */ int int digit low
- = Hex Values[*(++eptr)]; if ( digit high == -1 || digit low == -1 ) {
- /* *dptr='?'; */ ok=1; /* Bad return code */
- } else {
- *dptr = 16* digit high + digit low;
- }
- } else {
- /* Case 3: Other characters map to themselves */
- *dptr = *eptr;
- }
- ++dptr;
- ++eptr;
- }
- *dptr = '\0';
- /* Null terminator for string */ return ok;
- }
Figure 22.1: C function cgi decode version 1.0. The C function cgi decode translates a cgi-encoded string to a plain ASCII string, reversing the encoding applied by the common gateway interface of most Web servers. Repeated from Figure 12.1 in Chapter 12.

<!-- p.453 -->
- Regression Test Selection Techniques
- #include "hex values.h"
- /**
- Translate a string from the CGI encoding to plain ascii text.
- *
- '+' becomes space, %xx becomes byte with hex value xx,
- * other alphanumeric characters map to themselves, illegal to '?'.
- *
- Returns 0 for success, positive for erroneous input
- *
- 1 = bad hex digit, non-ascii char, or premature end.
- */ int cgi decode(char *encoded, char *decoded) { char *eptr = encoded;
char *dptr = decoded;
int ok=0;
while (*eptr) { char c;
c = *eptr;
if (c == '+') {
- /* Case 1: '+' maps to blank */
- *dptr = ' ';
- } else if (c == '%') { /* Case 2: '%xx' is hex for character xx */
- && *(eptr + 2) )) {
- /* \%xx must precede EOL */ if (! ( *(eptr + 1)
ok = 1; return;
- }
- /* OK, we know the xx are there, now decode them */ digit high = Hex Values[*(++eptr)]; /* note illegal => -1 */ int int digit low
- = Hex Values[*(++eptr)]; digit high == -1 || digit low == -1 ) { if (
- /* *dptr='?'; */ ok=1; /* Bad return code */
- } else {
- *dptr = 16* digit high + digit low;
- }
- } else {
- /* Case 3: Other characters map to themselves */
- *dptr = *eptr;
- } if (! isascii(*dptr)) { /* Produce only legal ascii */
- *dptr = '?'; ok = 1;
- }
- ++dptr;
- ++eptr;
- }
- *dptr = '\0';
- /* Null terminator for string */ return ok;
- }
Figure 22.2: Version 2.0 of the C function cgi decode adds a control on hexadecimal escape sequences to reveal incorrect escape sequences at the end of the input string and a new branch to deal with non-ASCII characters.

<!-- p.454 -->
System, Acceptance, and Regression Testing
Id
- Test case
- Path
TC1
- A B M
- " "
TC2
- A B C D F L ... B M
- "test+case%1Dadequacy"
TC3
- A B C D F L ... B M
- "adequate+test%0Dexecution%7U"
TC4
- A B C D G H L B M
- "%3D"
TC5
- A B C D G I L B M
- "%A"
TC6
- A B C D F L B C E L B C D F L B M
- "a+b"
TC7
- A B C D F L B C D F L B C D F L B C D F L B M
- "test"
TC8
- A B C E L B C D G I L ... B M
- "+%0D+%4J"
TC9
- A B C D F L ... B M
- "first+test%9Ktest%K9"
Figure 22.3: Paths covered by the structural test cases derived for version 1.0 of function cgi decode. Paths are given referring to the nodes of the control flow graph of
Figure 22.4.
fied pairs of definitions with uses (DU pairs, cf. Sections 6.1, page 77 and 13.2, page
236). DF regression selection techniques reexecute test cases that, when executed on data flow (DF)
regression test the original program, exercise DU pairs that were deleted or modified in the revised program. Test cases that executed a conditional statement whose predicate was altered are also selected, since the changed predicate could alter some old definition-use associations. Figure 22.5 shows the new definitions and uses introduced by modifications to cgi decode.1 These new definitions and uses introduce new DU pairs and remove others.
- In contrast to code-based techniques, specification-based test selection techniques do not require recording the control flow paths executed by tests. Regression test cases can be identified from correspondence between test cases and specification items. For example, when using category partition, test cases correspond to sets of choices, while in finite state machine model-based approaches, test cases cover states and transitions.
Where test case specifications and test data are generated automatically from a specification or model, generation can simply be repeated each time the specification or model changes.
- Code-based regression test selection criteria can be adapted for model-based regression test selection. Consider, for example, the control flow graph derived from the process shipping order specification in Chapter 14. We add the following item to that specification:
Restricted countries: A set of restricted destination countries is maintained, based on
- current trade restrictions. If the shipping address contains a restricted destina- tion country, only credit card payments are accepted for that order, and shipping
1When dealing with arrays, we follow the criteria discussed in Chapter 13: A change of an array value is a definition of the array and a use of the index. A use of an array value is a use of both the array and the index.

<!-- p.455 -->
- Regression Test Selection Techniques int cgi_decode(char *encoded, char *decoded)
- A
- { char *eptr = encoded;
char *dptr = decoded;
int ok = 0;
while (*eptr) {
- B
- False
- True
- C char c;
c = *eptr;
if (c == '+') {
- False
- True
- D
- E
- *dptr = ' '; elseif (c == '%') {
- }
- False
- True if (! ( *(eptr + 1) && *(eptr + 2) )) {
- X
- False
- True ok = 1; return;
- Y
- }
- G int digit_high = Hex_Values[*(++eptr)];
else
- F int digit_low = Hex_Values[*(++eptr)];
- *dptr = *eptr; if (digit_high == -1 || digit_low == -1) {
- }
- True
- False else {
- H
- I ok = 1;
- *dptr = 16 * digit_high +
- } digit_low;
- } if (! isascii(*dptr)) {
- W
*dptr = '\0';
- M
- True return ok;
- *dptr = '?';
- Z
- False
}
- ok = 1;
- }
- ++dptr;
- L
- ++eptr;
- }
Figure 22.4: The control flow graph of function cgi decode version 2.0. Gray background indicates the changes from the former version.

<!-- p.456 -->
System, Acceptance, and Regression Testing
Variable
- Definitions
- Uses
*eptr
- X eptr
- X dptr
- Z
- W dptr
- Z W ok
- Y Z
Figure 22.5: Definitions and uses introduced by changes in cgi decode. Labels refer to the nodes in the control flow graph of Figure 22.4.
- proceeds only after approval by a designated company officer responsible for checking that the goods ordered may be legally exported to that country.
- The new requirement can be added to the flow graph model of the specification as illustrated in Figure 22.6.
- We can identify regression test cases with the CFG criterion that selects all cases that correspond to international shipping addresses (i.e., test cases TC-1 and TC-5 from the following table). The table corresponds to the functional test cases derived using to the method described in Chapter 14 on page 259.
- Case
- Too
- Ship
- Ship
- Cust
- Pay
- Same
- CC small where method type method addr valid
- TC-1
- No
- Int
- Air
- Bus
- CC
- No
- Yes
- TC-2
- No
- Dom
- Land
- TC-3
- Yes
- TC-4
- No
- Dom
- Air
- TC-5
- No
- Int
- Land
- TC-6
- No
- Edu
- Inv
- TC-7
- No
- CC
- Yes
- TC-8
- No
- CC
- No (abort)
- TC-9
- No
- CC
- No (no abort)
- Models derived for testing can be used not only for selecting regression test cases, but also for generating test cases for the new code. In the preceding example, we can use the model not only to identify the test cases that should be reused, but also to generate new test cases for the new functionality, following the combinatorial approaches described in Chapter 11.

#### Test Case Prioritization and Selective Execution
Regression testing criteria may select a large portion of a test suite. When a regression test suite is too large, we must further reduce the set of test cases to be executed.
- Random sampling is a simple way to reduce the size of the regression test suite.
Better approaches prioritize test cases to reflect their predicted usefulness. In a con-

<!-- p.457 -->
- Test Case Prioritization and Selective Execution
- Process shipping order
- CostOfGoods < MinOrder no international shipping address domestic
- Shipping address in {restricted countries} yes preferred shipping method = land freight, OR no order in {allowed goods}
- expedited land freight OR overnight air preferred shipping method = air calculate domestic freight OR expedited air freight shipping charge calculate international shipping charge total charge = goods + shipping no yes individual customer no no
- yes method of payement credit card yes no obtain credit card data: number, name on card, expiration date yes billing address = shipping address no obtain billing address no valid credit card yes invoice information no payement status = valid enter order abort order?
prepare receipt yes invalid order
Figure 22.6: A flow graph model of the specification of the shipping order functionality presented in Chapter 14, augmented with the "restricted country" requirement. The changes in the flow graph are indicated in black.

<!-- p.458 -->
System, Acceptance, and Regression Testing tinuous cycle of retesting as the product evolves, high-priority test cases are selected more often than low-priority test cases. With a good selection strategy, all test cases are executed sooner or later, but the varying periods result in an efficient rotation in which the cases most likely to reveal faults are executed most frequently.
- Priorities can be assigned in many ways. A simple priority scheme assigns priority according to the execution history: Recently executed test cases are given low priority, while test cases that have not been recently executed are given high priority. In the execution history priority schema extreme, heavily weighting execution history approximates round robin selection.
- Other history-based priority schemes predict fault detection effectiveness. Test cases that have revealed faults in recent versions are given high priority. Faults are fault revealing priority schema not evenly distributed, but tend to accumulate in particular parts of the code or around particular functionality. Test cases that exercised faulty parts of the program in the past often exercise faulty portions of subsequent revisions.
- Structural coverage leads to a set of priority schemes based on the elements covered by a test case. We can give high priority to test cases that exercise elements that have structural priority schema not recently been exercised. Both the number of elements covered and the "age" of each element (time since that element was covered by a test case) can contribute to the prioritization.
- Structural priority schemes produce several criteria depending on which elements we consider: statements, conditions, decisions, functions, files, and so on. The choice of the element of interest is usually driven by the testing level. Fine-grain elements such as statements and conditions are typically used in unit testing, while in integration or system testing one can consider coarser grain elements such as methods, features, and files.

#### Open Research Issues
System requirements include many nonfunctional behavioral properties. While there is an active research community in reliability testing, in general, assessment of nonfunctional properties is not as well-studied as testing for correctness. Moreover, as trends in software develop, new problems for test and analysis are following the emphasis on particular nonfunctional properties. A prominent example of this over the last several years, and with much left to do, is test and analysis to assess and improve security.
- Selective regression test selection based on analysis of source code is now wellstudied. There remains need and opportunity for improvement in techniques that give up the safety guarantee (selecting all test cases that might be affected by a software change) to obtain more significant test suite reductions. Specification-based regression test selection is a promising avenue of research, particularly as more systems incorporate components without full source code.
- Increasingly ubiquitous network access is blurring the once-clear lines between alpha and beta testing and opening possibilities for gathering much more information from execution of deployed software. We expect to see advances in approaches to gathering information (both from failures and from normal execution) as well as exploiting potentially large amounts of gathered information. Privacy and confidentiality are an important research challenge in postdeployment monitoring.

<!-- p.459 -->
- Test Case Prioritization and Selective Execution

#### Further Reading
Musa [Mus04] is a guide to reliability engineering from a pioneer in the field; ongoing research appears in the International Symposium on Software Reliability Engineering (ISSRE) conference series. Graves et al. [GHK+98] and Rothermel and Harrold [RH97] provide useful overviews of selective regression testing. Kim and Porter
[KP02] describe history-based test prioritization. Barnum [Bar01] is a well-regarded text on usability testing; Nielsen [Nie00] is a broader popular introduction to usability engineering, with a chapter on usability testing.

#### Exercises
22.1. Consider the Chipmunk Computer Web presence. Define at least one test case that may serve both during final integration and early system testing, at least one that serves only as an integration test case, and at least one that is more suitable as a system test case than as a final integration test case. Explain your choices.
22.2. When and why should testing responsibilities shift from the development team to an independent quality team? In what circumstances might using an independent quality team be impractical?
22.3. Identify some kinds of properties that cannot be efficiently verified with system testing, and indicate how you would verify them.
22.4. Provide two or more examples of resource limitations that may impact system test more than module and integration test. Explain the difference in impact.
22.5. Consider the following required property of the Chipmunk Computer Web presence:
- Customers should perceive that purchasing a computer using the Chip- munk Web presence is at least as convenient, fast, and intuitive as purchasing a computer in an off-line retail store.
Would you check it as part of system or acceptance testing? Reformulate the property to allow test designers to check it in a different testing phase (system testing, if you consider the property checkable as part of acceptance testing, or vice versa).

<!-- p.460 -->
System, Acceptance, and Regression Testing
