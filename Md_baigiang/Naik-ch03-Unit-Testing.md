# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 3: Unit Testing

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 83–119 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.83 -->

#### Unit Testing
- Knowledge is of no value unless you put it into practice.
- — Anton Chekhov

#### CONCEPT OF UNIT TESTING
In this chapter we consider the first level of testing, that is, unit testing. Unit testing refers to testing program units in isolation. However, there is no consensus on the definition of a unit. Some examples of commonly understood units are functions, procedures, or methods. Even a class in an object-oriented programming language can be considered as a program unit. Syntactically, a program unit is a piece of code, such as a function or method of class, that is invoked from outside the unit and that can invoke other program units. Moreover, a program unit is assumed to implement a well-defined function providing a certain level of abstraction to the implementation of higher level functions. The function performed by a program unit may not have a direct association with a system-level function. Thus, a program unit may be viewed as a piece of code implementing a "low"-level function. In this chapter, we use the terms unit and module interchangeably.
- Now, given that a program unit implements a function, it is only natural to test the unit before it is integrated with other units. Thus, a program unit is tested in isolation, that is, in a stand-alone manner. There are two reasons for testing a unit in a stand-alone manner. First, errors found during testing can be attributed to a specific unit so that it can be easily fixed. Moreover, unit testing removes dependencies on other program units. Second, during unit testing it is desirable to verify that each distinct execution of a program unit produces the expected result. In terms of code details, a distinct execution refers to a distinct path in the unit. Ideally, all possible—or as much as possible—distinct executions are to be considered during unit testing. This requires careful selection of input data for each distinct execution. A programmer has direct access to the input vector of the unit by executing a program unit in isolation. This direct access makes it easier to execute as many distinct paths as desirable or possible. If multiple units are put together for
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.84 -->
- UNIT TESTING testing, then a programmer needs to generate test input with indirect relationship with the input vectors of several units under test. The said indirect relationship makes it difficult to control the execution of distinct paths in a chosen unit.
- Unit testing has a limited scope. A programmer will need to verify whether or not a code works correctly by performing unit-level testing. Intuitively, a programmer needs to test a unit as follows:
- Execute every line of code. This is desirable because the programmer needs to know what happens when a line of code is executed. In the absence of such basic observations, surprises at a later stage can be expensive.
- Execute every predicate in the unit to evaluate them to true and false separately.
- Observe that the unit performs its intended function and ensure that it contains no known errors.
- In spite of the above tests, there is no guarantee that a satisfactorily tested unit is functionally correct from a systemwide perspective. Not everything pertinent to a unit can be tested in isolation because of the limitations of testing in isolation. This means that some errors in a program unit can only be found later, when the unit is integrated with other units in the integration testing and system testing phases.
Even though it is not possible to find all errors in a program unit in isolation, it is still necessary to ensure that a unit performs satisfactorily before it is used by other program units. It serves no purpose to integrate an erroneous unit with other units for the following reasons: (i) many of the subsequent tests will be a waste of resources and (ii) finding the root causes of failures in an integrated system is more resource consuming.
- Unit testing is performed by the programmer who writes the program unit because the programmer is intimately familiar with the internal details of the unit.
The objective for the programmer is to be satisfied that the unit works as expected.
Since a programmer is supposed to construct a unit with no errors in it, a unit test is performed by him or her to their satisfaction in the beginning and to the satisfaction of other programmers when the unit is integrated with other units. This means that all programmers are accountable for the quality of their own work, which may include both new code and modifications to the existing code. The idea here is to push the quality concept down to the lowest level of the organization and empower each programmer to be responsible for his or her own quality. Therefore, it is in the best interest of the programmer to take preventive actions to minimize the number of defects in the code. The defects found during unit testing are internal to the software development group and are not reported up the personnel hierarchy to be counted in quality measurement metrics. The source code of a unit is not used for interfacing by other group members until the programmer completes unit testing and checks in the unit to the version control system.
- Unit testing is conducted in two complementary phases:
- Static unit testing
- Dynamic unit testing

<!-- p.85 -->
- 3.2 STATIC UNIT TESTING
In static unit testing, a programmer does not execute the unit; instead, the code is examined over all possible behaviors that might arise during run time. Static unit testing is also known as non-execution-based unit testing, whereas dynamic unit testing is execution based. In static unit testing, the code of each unit is validated against requirements of the unit by reviewing the code. During the review process, potential issues are identified and resolved. For example, in the C programming language the two program-halting instructions are abort() and exit(). While the two are closely related, they have different effects as explained below:
- Abort(): This means abnormal program termination. By default, a call to abort() results in a run time diagnostic and program self-destruction. The program destruction may or may not flush and close opened files or remove temporary files, depending on the implementation.
- Exit(): This means graceful program termination. That is, the exit() call closes the opened files and returns a status code to the execution environ- ment.
- Whether to use abort() or exit() depends on the context that can be easily detected and resolved during static unit testing. More issues caught earlier lead to fewer errors being identified in the dynamic test phase and result in fewer defects in shipped products. Moreover, performing static tests is less expensive than performing dynamic tests. Code review is one component of the defect minimization process and can help detect problems that are common to software development.
After a round of code review, dynamic unit testing is conducted. In dynamic unit testing, a program unit is actually executed and its outcomes are observed. Dynamic unit testing means testing the code by actually running it. It may be noted that static unit testing is not an alternative to dynamic unit testing. A programmer performs both kinds of tests. In practice, partial dynamic unit testing is performed concurrently with static unit testing. If the entire dynamic unit testing has been performed and a static unit testing identifies significant problems, the dynamic unit testing must be repeated. As a result of this repetition, the development schedule may be affected. To minimize the probability of such an event, it is required that static unit testing be performed prior to the final dynamic unit testing.

#### STATIC UNIT TESTING
Static unit testing is conducted as a part of a larger philosophical belief that a software product should undergo a phase of inspection and correction at each milestone in its life cycle. At a certain milestone, the product need not be in its final form. For example, completion of coding is a milestone, even though coding of all the units may not make the desired product. After coding, the next milestone is testing all or a substantial number of units forming the major components of the product. Thus, before units are individually tested by actually executing them, those are subject to usual review and correction as it is commonly understood. The idea behind review is to find the defects as close to their points of origin as possible so

<!-- p.86 -->
- UNIT TESTING that those defects are eliminated with less effort, and the interim product contains fewer defects before the next task is undertaken.
- In static unit testing, code is reviewed by applying techniques commonly known as inspection and walkthrough. The original definition of inspection was coined by Michael Fagan [1] and that of walkthrough by Edward Yourdon [2]:
- Inspection: It is a step-by-step peer group review of a work product, with each step checked against predetermined criteria.
- Walkthrough: It is a review where the author leads the team through a manual or simulated execution of the product using predefined scenarios.
Regardless of whether a review is called an inspection or a walkthrough, it is a systematic approach to examining source code in detail. The goal of such an exercise is to assess the quality of the software in question, not the quality of the process used to develop the product [3]. Reviews of this type are characterized by significant preparation by groups of designers and programmers with varying degree of interest in the software development project. Code examination can be time consuming. Moreover, no examination process is perfect. Examiners may take shortcuts, may not have adequate understanding of the product, and may accept a product which should not be accepted. Nonetheless, a well-designed code review process can find faults that may be missed by execution-based testing. The key to the success of code review is to divide and conquer, that is, having an examiner inspect small parts of the unit in isolation, while making sure of the following:
(i) nothing is overlooked and (ii) the correctness of all examined parts of the module implies the correctness of the whole module. The decomposition of the review into discrete steps must assure that each step is simple enough that it can be carried out without detailed knowledge of the others.
- The objective of code review is to review the code, not to evaluate the author of the code. A clash may occur between the author of the code and the reviewers, and this may make the meetings unproductive. Therefore, code review must be planned and managed in a professional manner. There is a need for mutual respect, openness, trust, and sharing of expertise in the group. The general guidelines for performing code review consists of six steps as outlined in Figure 3.1: readiness, preparation, examination, rework, validation, and exit. The input to the readiness step is the criteria that must be satisfied before the start of the code review process, and the process produces two types of documents, a change request (CR) and a report. These steps and documents are explained in the following.

**Step 1:**

**Readiness**
- The author of the unit ensures that the unit under test is ready for review. A unit is said to be ready if it satisfies the following criteria:
- Completeness: All the code relating to the unit to be reviewed must be available. This is because the reviewers are going to read the code and try to understand it. It is unproductive to review partially written code or code that is going to be significantly modified by the programmer.

<!-- p.87 -->
- 3.2 STATIC UNIT TESTING
- Readiness
- Criteria
- Preparation
- Change
- Examination requests
- Rework
- Validation
- Report
- Exit
Figure 3.1
- Steps in the code review process.
- Minimal Functionality: The code must compile and link. Moreover, the code must have been tested to some extent to make sure that it performs its basic functionalities.
- Readability: Since code review involves actual reading of code by other programmers, it is essential that the code is highly readable.
- Some code characteristics that enhance readability are proper format- ting, using meaningful identifier names, straightforward use of pro- gramming language constructs, and an appropriate level of abstraction using function calls. In the absence of readability, the reviewers are likely to be discouraged from performing the task effectively.
- Complexity: There is no need to schedule a group meeting to review straightforward code which can be easily reviewed by the programmer.
- The code to be reviewed must be of sufficient complexity to warrant group review. Here, complexity is a composite term referring to the number of conditional statements in the code, the number of input data elements of the unit, the number of output data elements produced by the unit, real-time processing of the code, and the number of other units with which the code communicates.
- Requirements and Design Documents: The latest approved version of the low-level design specification or other appropriate descriptions

<!-- p.88 -->
- UNIT TESTING
TABLE 3.1
- Hierarchy of System Documents
Requirement: High-level marketing or product proposal.
Functional specification: Software engineering response to the marketing proposal.
High-level design: Overall system architecture.
Low-level design: Detailed specification of the modules within the architecture.
Programming: Coding of the modules.
- of program requirements (see Table 3.1) should be available. These documents help the reviewers in verifying whether or not the code under review implements the expected functionalities. If the low-level design document is available, it helps the reviewers in assessing whether or not the code appropriately implements the design.
- All the people involved in the review process are informed of the group review meeting schedule two or three days before the meeting.
- They are also given a copy of the work package for their perusal. Reviews are conducted in bursts of 1–2 hours. Longer meetings are less and less productive because of the limited attention span of human beings. The rate of code review is restricted to about 125 lines of code (in a high-level language) per hour. Reviewing complex code at a higher rate will result in just glossing over the code, thereby defeating the fundamental purpose of code review. The composition of the review group involves a number of people with different roles. These roles are explained as follows:
- Moderator: A review meeting is chaired by the moderator. The mod- erator is a trained individual who guides the pace of the review process.
- The moderator selects the reviewers and schedules the review meetings.
- Myers suggests that the moderator be a member of a group from an unrelated project to preserve objectivity [4].
- Author: This is the person who has written the code to be reviewed.
- Presenter: A presenter is someone other than the author of the code.
- The presenter reads the code beforehand to understand it. It is the presenter who presents the author's code in the review meeting for the following reasons: (i) an additional software developer will under- stand the work within the software organization; (ii) if the original programmer leaves the company with a short notice, at least one other programmer in the company knows what is being done; and (iii) the original programmer will have a good feeling about his or her work, if someone else appreciates their work. Usually, the presenter appreciates the author's work.
- Recordkeeper: The recordkeeper documents the problems found dur- ing the review process and the follow-up actions suggested. The person should be different than the author and the moderator.
- Reviewers: These are experts in the subject area of the code under review. The group size depends on the content of the material under

<!-- p.89 -->
- 3.2 STATIC UNIT TESTING review. As a rule of thumb, the group size is between 3 and 7. Usually this group does not have manager to whom the author reports. This is because it is the author's ongoing work that is under review, and neither a completed work nor the author himself is being reviewed.
- Observers: These are people who want to learn about the code under review. These people do not participate in the review process but are simply passive observers.

**Step 2:**

**Preparation**
- Before the meeting, each reviewer carefully reviews the work package. It is expected that the reviewers read the code and under- stand its organization and operation before the review meeting. Each reviewer develops the following:
- List of Questions: A reviewer prepares a list of questions to be asked, if needed, of the author to clarify issues arising from his or her reading.
- A general guideline of what to examine while reading the code is outlined in Table 3.2.
- Potential CR: A reviewer may make a formal request to make a change. These are called change requests rather than defect reports.
- At this stage, since the programmer has not yet made the code pub- lic, it is more appropriate to make suggestions to the author to make changes, rather than report a defect. Though CRs focus on defects in the code, these reports are not included in defect statistics related to the product.
- Suggested Improvement Opportunities: The reviewers may suggest how to fix the problems, if there are any, in the code under review.
- Since reviewers are experts in the subject area of the code, it is not unusual for them to make suggestions for improvements.

**Step 3:**

**Examination**
- The examination process consists of the following activities:
- The author makes a presentation of the procedural logic used in the code, the paths denoting major computations, and the dependency of the unit under review on other units.
- The presenter reads the code line by line. The reviewers may raise questions if the code is seen to have defects. However, problems are not resolved in the meeting. The reviewers may make general suggestions on how to fix the defects, but it is up to the author of the code to take corrective measures after the meeting ends.
- The recordkeeper documents the change requests and the suggestions for fixing the problems, if there are any. A CR includes the following details:
- 1. Give a brief description of the issue or action item.
- 2. Assign a priority level (major or minor) to a CR.
- 3. Assign a person to follow up the issue. Since a CR documents a potential problem, there is a need for interaction between the author

<!-- p.90 -->
- UNIT TESTING
TABLE 3.2
- Code Review Checklist
1. Does the code do what has been specified in the design specification?
2. Does the procedure used in the module solve the problem correctly?
3. Does a software module duplicate another existing module which could be reused?
4. If library modules are being used, are the right libraries and the right versions of the libraries
- being used?
5. Does each module have a single entry point and a single exit point? Multiple exit and entry
- point programs are harder to test.
6. Is the cyclomatic complexity of the module more than 10? If yes, then it is extremely difficult
- to adequately test the module.
7. Can each atomic function be reviewed and understood in 10–15 minutes? If not, it is con-
- sidered to be too complex.
8. Have naming conventions been followed for all identifiers, such as pointers, indices, variables,
- arrays, and constants? It is important to adhere to coding standards to ease the introduction of a new contributor (programmer) to the development of a system.
9. Has the code been adequately commented upon?
10. Have all the variables and constants been correctly initialized? Have correct types and scopes
- been checked?
11. Are the global or shared variables, if there are any, carefully controlled?
12. Are there data values hard coded in the program? Rather, these should be declared as variables.
13. Are the pointers being used correctly?
14. Are the dynamically acquired memory blocks deallocated after use?
15. Does the module terminate abnormally? Will the module eventually terminate?
16. Is there a possibility of an infinite loop, a loop that never executes, or a loop with a premature
- exit?
17. Have all the files been opened for use and closed at termination?
18. Are there computations using variables with inconsistent data types? Is overflow or underflow
- a possibility?
19. Are error codes and condition messages produced by accessing a common table of messages?
- Each error code should have a meaning, and all of the meanings should be available at one place in a table rather than scattered all over the program code.
20. Is the code portable? The source code is likely to execute on multiple processor architectures
- and on different operating systems over its lifetime. It must be implemented in a manner that does not preclude this kind of a variety of execution environments.
21. Is the code efficient? In general, clarity, readability, or correctness should not be sacrificed
- for efficiency. Code review is intended to detect implementation choices that have adverse effects on system performance.
of the code and one of the reviewers, possibly the reviewer who made the CR.
- 4. Set a deadline for addressing a CR.
- The moderator ensures that the meeting remains focused on the review process. The moderator makes sure that the meeting makes progress at a certain rate so that the objective of the meeting is achieved.

<!-- p.91 -->
- 3.2 STATIC UNIT TESTING
- At the end of the meeting, a decision is taken regarding whether or not to call another meeting to further review the code. If the review process leads to extensive rework of the code or critical issues are identified in the process, then another meeting is generally convened.
- Otherwise, a second meeting is not scheduled, and the author is given the responsibility of fixing the CRs.

**Step 4:**

**Rework**
- At the end of the meeting, the recordkeeper produces a sum- mary of the meeting that includes the following information:
- A list of all the CRs, the dates by which those will be fixed, and the names of the persons responsible for validating the CRs
- A list of improvement opportunities
- The minutes of the meeting (optional)
- A copy of the report is distributed to all the members of the review group.
- After the meeting, the author works on the CRs to fix the problems. The author documents the improvements made to the code in the CRs. The author makes an attempt to address the issues within the agreed-upon time frame using the prevailing coding conventions [5].

**Step 5:**

**Validation**
- The CRs are independently validated by the moderator or another person designated for this purpose. The validation process involves checking the modified code as documented in the CRs and ensuring that the suggested improvements have been implemented correctly. The revised and final version of the outcome of the review meeting is distributed to all the group members.

**Step 6:**

**Exit**
- Summarizing the review process, it is said to be complete if all of the following actions have been taken:
- Every line of code in the unit has been inspected.
- If too many defects are found in a module, the module is once again reviewed after corrections are applied by the author. As a rule of thumb, if more than 5% of the total lines of code are thought to be contentious, then a second review is scheduled.
- The author and the reviewers reach a consensus that when corrections have been applied the code will be potentially free of defects.
- All the CRs are documented and validated by the moderator or someone else. The author's follow-up actions are documented.
- A summary report of the meeting including the CRs is distributed to all the members of the review group.
- The effectiveness of static testing is limited by the ability of a reviewer to find defects in code by visual means. However, if occurrences of defects depend on some actual values of variables, then it is a difficult task to identify those defects by visual means. Therefore, a unit must be executed to observe its behaviors in response to a variety of inputs. Finally, whatever may be the effectiveness of static tests, one cannot feel confident without actually running the code.

<!-- p.92 -->
- UNIT TESTING
- It is important to collect measurement data pertinent to

**Code Review Metrics** a review process, so that the review process can be evaluated, made visible to the upper management as a testing strategy, and improved to be more effective.
Moreover, collecting metrics during code review facilitates estimation of review time and resources for future projects. Thus, code review is a viable testing strategy that can be effectively used to improve the quality of products at an early stage.
The following metrics can be collected from a code review:
- Number of lines of code (LOC) reviewed per hour
- Number of CRs generated per thousand lines of code (KLOC)
- Number of CRs generated per hour
- Total number of CRs generated per project
- Total number of hours spent on code review per project

#### DEFECT PREVENTION
It is in the best interest of the programmers in particular and the company in general to reduce the number of CRs generated during code review. This is because CRs are indications of potential problems in the code, and those problems must be resolved before different program units are integrated. Addressing CRs means spending more resources and potentially delaying the project. Therefore, it is essential to adopt the concept of defect prevention during code development. In practice, defects are inadvertently introduced by programmers. Those accidents can be reduced by taking preventive measures. It is useful to develop a set of guidelines to construct code for defect minimization as explained in the following. These guidelines focus on incorporating suitable mechanisms into the code:
- Build internal diagnostic tools, also known as instrumentation code, into the units. Instrumentation codes are useful in providing information about the internal states of the units. These codes allow programmers to realize built-in tracking and tracing mechanisms. Instrumentation plays a passive role in dynamic unit testing. The role is passive in the sense of observing and recording the internal behavior without actively testing a unit.
- Use standard controls to detect possible occurrences of error conditions.
- Some examples of error detection in the code are divides by zero and array index out of bounds.
- Ensure that code exists for all return values, some of which may be invalid.
- Appropriate follow-up actions need to be taken to handle invalid return values.
- Ensure that counter data fields and buffer overflow and underflow are appropriately handled.
- Provide error messages and help texts from a common source so that changes in the text do not cause inconsistency. Good error messages

<!-- p.93 -->
- 3.3 DEFECT PREVENTION identify the root causes of the problems and help users in resolving the problems [7].
- Validate input data, such as the arguments, passed to a function.
- Use assertions to detect impossible conditions, undefined uses of data, and undesirable program behavior. An assertion is a Boolean statement which should never be false or can be false only if an error has occurred. In other words, an assertion is a check on a condition which is assumed to be true, but it can cause a problem if it not true. Assertion should be routinely used to perform the following kinds of checks:
- 1. Ensure that preconditions are satisfied before beginning to execute a unit. A precondition is a Boolean function on the states of a unit spec- ifying our expectation of the state prior to initiating an activity in the code.
- 2. Ensure that the expected postconditions are true while exiting from the unit. A postcondition is a Boolean function on the state of a unit speci- fying our expectation of the state after an activity has been completed.
- The postconditions may include an invariance.
- 3. Ensure that the invariants hold. That is, check invariant states— conditions which are expected not to change during the execution of a piece of code.
- Leave assertions in the code. You may deactivate them in the released version of code in order to improve the operational performance of the system.
- Fully document the assertions that appear to be unclear.
- After every major computation, reverse-compute the input(s) from the results in the code itself. Then compare the outcome with the actual inputs for correctness. For example, suppose that a piece of code computes the square root of a positive number. Then square the output value and com- pare the result with the input. It may be needed to tolerate a margin of error in the comparison process.
- In systems involving message passing, buffer management is an important internal activity. Incoming messages are stored in an already allocated buffer. It is useful to generate an event indicating low buffer availability before the system runs out of buffer. Develop a routine to continually monitor the availability of buffer after every use, calculate the remaining space available in the buffer, and call an error handling routine if the amount of available buffer space is too low.
- Develop a timer routine which counts down from a preset time until it either hits zero or is reset. If the software is caught in an infinite loop, the timer will expire and an exception handler routine can be invoked.
- Include a loop counter within each loop. If the loop is ever executed less than the minimum possible number of times or more than the maximum possible number of times, then invoke an exception handler routine.

<!-- p.94 -->
- UNIT TESTING
- Define a variable to indicate the branch of decision logic that will be taken.
- Check this value after the decision has been made and the right branch has supposedly been taken. If the value of the variable has not been preset, there is probably a fall-through condition in the logic.

#### DYNAMIC UNIT TESTING
Execution-based unit testing is referred to as dynamic unit testing. In this testing, a program unit is actually executed in isolation, as we commonly understand it.
However, this execution differs from ordinary execution in the following way:
- 1. A unit under test is taken out of its actual execution environment.
- 2. The actual execution environment is emulated by writing more code
- (explained later in this section) so that the unit and the emulated environment can be compiled together.
- 3. The above compiled aggregate is executed with selected inputs. The outcome of such an execution is collected in a variety of ways, such as straightforward observation on a screen, logging on files, and software instrumentation of the code to reveal run time behavior. The result is compared with the expected outcome. Any difference between the actual and expected outcome implies a failure and the fault is in the code.
- An environment for dynamic unit testing is created by emulating the context of the unit under test, as shown in Figure 3.2. The context of a unit test consists of two parts: (i) a caller of the unit and (ii) all the units called by the unit. The environment of a unit is emulated because the unit is to be tested in isolation and the emulating environment must be a simple one so that any fault found as a result of running the unit can be solely attributed to the unit under test.
The caller unit is known as a test driver, and all the emulations of the units called by the unit under test are called stubs. The test driver and the stubs are together called scaffolding. The functions of a test driver and a stub are explained as follows:
- Test Driver: A test driver is a program that invokes the unit under test.
- The unit under test executes with input values received from the driver and, upon termination, returns a value to the driver. The driver compares the actual outcome, that is, the actual value returned by the unit under test, with the expected outcome from the unit and reports the ensuing test result.
- The test driver functions as the main unit in the execution process. The driver not only facilitates compilation, but also provides input data to the unit under test in the expected format.
- Stubs: A stub is a "dummy subprogram" that replaces a unit that is called by the unit under test. Stubs replace the units called by the unit under test.
- A stub performs two tasks. First, it shows an evidence that the stub was,

<!-- p.95 -->
- 3.4 DYNAMIC UNIT TESTING
- Test
- Results driver
- Call and pass input
- Output parameters parameters
- Unit Under Test
- Acknowledge
- Acknowledge
- Call
- Call
- Stub
- Print
- Print
- Stub
Figure 3.2
- Dynamic unit test environment. in fact, called. Such evidence can be shown by merely printing a message.
- Second, the stub returns a precomputed value to the caller so that the unit under test can continue its execution.
- The driver and the stubs are never discarded after the unit test is completed.
Instead, those are reused in the future in regression testing of the unit if there is such a need. For each unit, there should be one dedicated test driver and several stubs as required. If just one test driver is developed to test multiple units, the driver will be a complicated one. Any modification to the driver to accommodate changes in one of the units under test may have side effects in testing the other units. Similarly, the test driver should not depend on the external input data files but, instead, should have its own segregated set of input data. The separate input data file approach becomes a very compelling choice for large amounts of test input data. For example, if hundreds of input test data elements are required to test more than one unit, then it is better to create a separate input test data file rather than to include the same set of input test data in each test driver designed to test the unit.
- The test driver should have the capability to automatically determine the success or failure of the unit under test for each input test data. If appropriate, the driver should also check for memory leaks and problems in allocation and deallocation of memory. If the module opens and closes files, the test driver should check that these files are left in the expected open or closed state after each test.
The test driver can be designed to check the data values of the internal variable that

<!-- p.96 -->
- UNIT TESTING normally would not be available for checking at integration, system, or acceptance testing levels.
- The test driver and stubs are tightly coupled with the unit under test and should accompany the unit throughout its life cycle. A test driver and the stubs for a unit should be reusable and maintainable. Every time a unit is modified, the programmer should check whether or not to modify the corresponding driver and stubs. Whenever a new fault is detected in the unit, the corresponding test driver should be updated with a new set of input data to detect that fault and similar faults in the future. If the unit is expected to run on different platforms, the test driver and stubs should also be built to test the unit on new platforms. Finally, the test driver and stubs should be reviewed, cross-referenced with the unit for which these are written, and checked in to the version control system as a product along with the unit.
- The low-level design document provides guidance for the selection of input test data that are likely to uncover faults. Selection of test data is broadly based on the following techniques:
- Control Flow Testing: The following is an outline of control flow testing:
- (i) draw a control flow graph from a program unit; (ii) select a few control flow testing criteria; (iii) identify paths in the control flow graph to sat- isfy the selection criteria; (iv) derive path predicate expressions from the selected paths; and (v) by solving the path predicate expression for a path, generate values of the inputs to the program unit that are considered as a test case to exercise the corresponding path. A thorough discussion of control flow testing is given in Chapter 4.
- Data Flow Testing: The following is an outline of data flow testing:
- (i) draw a data flow graph from a program unit; (ii) select a few data flow testing criteria; (iii) identify paths in the data flow graph to satisfy the selection criteria; (iv) derive path predicate expressions from the selected paths; and (v) by solving the path predicate expression, generate values of the inputs to the program unit that are considered as a test case to exercise the corresponding path. Chapter 5 discusses data flow testing in greater detail.
- Domain Testing: In control flow and data flow testing, no specific types of faults are explicitly considered for detection. However, domain testing takes a new approach to fault detection. In this approach, a category of faults called domain errors are defined and then test data are selected to catch those faults. It is discussed in detail in Chapter 6.
- Functional Program Testing: In functional program testing one performs the following steps: (i) identify the input and output domains of a program;
- (ii) for a given input domain, select some special values and compute the expected outcome; (iii) for a given output domain, select some special values and compute the input values that will cause the unit to produce those output values; and (iv) consider various combinations of the input values chosen above. Chapter 9 discusses functional testing.

<!-- p.97 -->
- 3.5 MUTATION TESTING

#### MUTATION TESTING
Mutation testing has a rich and long history. It can be traced back to the late 1970s
[8–10]. Mutation testing was originally proposed by Dick Lipton, and the article by DeMillo, Lipton, and Sayward [9] is generally cited as the seminal reference.
Mutation testing is a technique that focuses on measuring the adequacy of test data (or test cases). The original intention behind mutation testing was to expose and locate weaknesses in test cases. Thus, mutation testing is a way to measure the quality of test cases, and the actual testing of program units is an added benefit.
Mutation testing is not a testing strategy like control flow or data flow testing. It should be used to supplement traditional unit testing techniques.
- A mutation of a program is a modification of the program created by introducing a single, small, legal syntactic change in the code. A modified program so obtained is called a mutant. The term mutant has been borrowed from biology.
Some of these mutants are equivalent to the original program, whereas others are faulty. A mutant is said to be killed when the execution of a test case causes it to fail and the mutant is considered to be dead.
- Some mutants are equivalent to the given program, that is, such mutants always produce the same output as the original program. In the real world, large programs are generally faulty, and test cases too contain faults. The result of executing a mutant may be different from the expected result, but a test suite does not detect the failure because it does not have the right test case. In this scenario the mutant is called killable or stubborn, that is, the existing set of test cases is insufficient to kill it. A mutation score for a set of test cases is the percentage of nonequivalent mutants killed by the test suite. The test suite is said to be mutation adequate if its mutation score is 100%. Mutation analysis is a two-step process:
- 1. The adequacy of an existing test suite is determined to distinguish the given program from its mutants. A given test suite may not be adequate to distinguish all the nonequivalent mutants. As explained above, those nonequivalent mutants that could not be identified by the given test suite are called stubborn mutants.
- 2. New test cases are added to the existing test suite to kill the stubborn mutants. The test suite enhancement process iterates until the test suite has reached a desired level of mutation score.
Let us consider the following program P that finds rank corresponding to the first time the maximum value appears in the array. For simplicity, we assume that the program P reads three input arguments and prints the message accordingly:
1. main(argc,argv)
2. int argc, r, i;
3. char *argv[];
4. { r = 1;
- for i = 2 to 3 do if (atoi(argv[i]) > atoi(argv[r])) r = i;

<!-- p.98 -->
- UNIT TESTING
7. printf("Value of the rank is %d \n", r);
8. exit(0); }
Now let us assume that we have the following test suite that tests the program P:
- Test case 1:
- Input: 1 2 3
- Output: Value of the rank is 3
- Test case 2:
- Input: 1 2 1
- Output: Values of the rank is 2
- Test case 3:
- Input: 3 1 2
- Output: Value of the rank is 1
- Now, let us mutate the program P. We can start with the following changes:
- Mutant 1: Change line 5 to for i = 1 to 3 do
- Mutant 2: Change line 6 to if (i > atoi(argv[r])) r = i;
- Mutant 3: Change line 6 to if (atoi(argv[i]) >= atoi(argv[r])) r = i;
- Mutant 4: Change line 6 to if (atoi(argv[r]) > atoi(argv[r])) r = i;
If we run the modified programs against the test suite, we will get the following results:
- Mutants 1 and 3: The programs will completely pass the test suite. In other words, mutants 1 and 3 are not killed.
- Mutant 2: The program will fail test case 2.
- Mutant 4: The program will fail test case 1 and test case 2.
- If we calculate the mutation score, we see that we created four mutants, and two of them were killed. This tells us that the mutation score is 50%, assuming that mutants 1 and 3 are nonequivalent.
- The score is found to be low. It is low because we assumed that mutants 1 and
3 are nonequivalent to the original program. We have to show that either mutants

<!-- p.99 -->
- 3.5 MUTATION TESTING
1 and 3 are equivalent mutants or those are killable. If those are killable, we need to add new test cases to kill these two mutants. First, let us analyze mutant 1 in order to derive a "killer" test. The difference between P and mutant 1 is the starting point. Mutant 1 starts with i = 1, whereas P starts with i = 2. There is no impact on the result r. Therefore, we conclude that mutant 1 is an equivalent mutant. Second, we add a fourth test case as follows:
- Test case 4:
- Input: 2 2 1
Then program P will produce the output "Value of the rank is 1" and mutant 3 will produce the output "Value of the rank is 2." Thus, this test data kills mutant 3, which give us a mutation score of 100%.
- In order to use the mutation testing technique to build a robust test suite, the test engineer needs to follow the steps that are outlined below:

**Step 1:**
- Begin with a program P and a set of test cases T known to be correct.

**Step 2:**
- Run each test case in T against the program P. If a test case fails, that is, the output is incorrect, program P must be modified and retested. If there are no failures, then continue with step 3.
- Create a set of mutants {Pi}, each differing from P by a simple, syntac-

**Step 3:**
- tically correct modification of P.

**Step 4:**
- Execute each test case in T against each mutant Pi. If the output of the mutant Pi differs from the output of the original program P, the mutant
- Pi is considered incorrect and is said to be killed by the test case. If Pi produces exactly the same results as the original program P for the tests in T, then one of the following is true:
- P and Pi are equivalent. That is, their behaviors cannot be distin- guished by any set of test cases. Note that the general problem of deciding whether or not a mutant is equivalent to the original program is undecidable.
- Pi is killable. That is, the test cases are insufficient to kill the mutant
- Pi. In this case, new test cases must be created.

**Step 5:**
- Calculate the mutation score for the set of test cases T. The muta- tion score is the percentage of nonequivalent mutants killed by the test data, that is, Mutation score = 100 × D/(N −E), where D is the dead mutants, N the total number of mutants, and E the number of equivalent mutants.

**Step 6:**
- If the estimated mutation adequacy of T in step 5 is not sufficiently high, then design a new test case that distinguishes Pi from P, add the new test case to T, and go to step 2. If the computed adequacy of T is more than an appropriate threshold, then accept T as a good measure of the correctness of P with respect to the set of mutant programs Pi, and stop designing new test cases.

<!-- p.100 -->
- UNIT TESTING
- Mutation testing makes two major assumptions:
- 1. Competent Programmer Hypothesis: This assumption states that program- mers are generally competent, and they do not create "random" programs.
- Therefore, we can assume that for a given problem a programmer will cre- ate a correct program except for simple errors. In other words, the mutants to be considered are the ones falling within a small deviation from the original program. In practice, such mutants are obtained by systematically and mechanically applying a set of transformations, called mutation oper- ators, to the program under test. These mutation operators are expected to model programming errors made by programmers. In practice, this may be only partly true.
- 2. Coupling Effect: This assumption was first hypothesized in 1978 by
- DeMillo et al. [9]. The assumption can be restated as complex faults are coupled to simple faults in such a way that a test suite detecting all simple faults in a program will detect most of the complex faults.
- This assumption has been empirically supported by Offutt [11] and theoretically demonstrated by Wah [12]. The fundamental premise of mutation testing as coined by Geist et al. [13] is: If the software contains a fault, there will usually be a set of mutants that can only be killed by a test case that also detect that fault.
- Mutation testing helps the tester to inject, by hypothesis, different types of faults in the code and develop test cases to reveal them. In addition, comprehensive testing can be performed by proper choice of mutant operations. However, a relatively large number of mutant programs need to be tested against many of the test cases before these mutants can be distinguished from the original program. Running the test cases, analyzing the results, identifying equivalent mutants [14], and developing additional test cases to kill the stubborn mutants are all time consuming. Robust automated testing tools such as Mothra [15] can be used to expedite the mutation testing process. Recently, with the availability of massive computing power, there has been a resurgence of mutation testing processes within the industrial community to use as a white-box methodology for unit testing [16, 17].
Researchers have shown that with an appropriate choice of mutant programs mutation testing is as powerful as path testing, domain testing [18], and data flow testing [19].

#### DEBUGGING
The programmer, after a program failure, identifies the corresponding fault and fixes it. The process of determining the cause of a failure is known as debugging.
Debugging occurs as a consequence of a test revealing a failure. Myers proposed three approaches to debugging in his book The Art of Software Testing [20]:
- Brute Force: The brute-force approach to debugging is preferred by many programmers. Here, "let the computer find the error" philosophy is used.

<!-- p.101 -->
- 3.6 DEBUGGING
- Print statements are scattered throughout the source code. These print state- ments provide a crude trace of the way the source code has executed.
- The availability of a good debugging tool makes these print statements redundant. A dynamic debugger allows the software engineer to navigate by stepping through the code, observe which paths have executed, and observe how values of variables change during the controlled execution.
- A good tool allows the programmer to assign values to several variables and navigate step by step through the code. Instrumentation code can be built into the source code to detect problems and to log intermediate val- ues of variables for problem diagnosis. One may use a memory dump after a failure has occurred to understand the final state of the code being debugged. The log and memory dump are reviewed to understand what happened and how the failure occurred.
- Cause Elimination: The cause elimination approach can be best described as a process involving induction and deduction [21]. In the induction part, first, all pertinent data related to the failure are collected , such as what happened and what the symptoms are. Next, the collected data are orga- nized in terms of behavior and symptoms, and their relationship is studied to find a pattern to isolate the causes. A cause hypothesis is devised, and the above data are used to prove or disprove the hypothesis. In the deduction part, a list of all possible causes is developed in order of their likelihoods, and tests are conducted to eliminate or substantiate each cause in decreas- ing order of their likelihoods. If the initial tests indicate that a particular hypothesis shows promise, test data are refined in an attempt to isolate the problem as needed.
- Backtracking: In this approach, the programmer starts at a point in the code where a failure was observed and traces back the execution to the point where it occurred. This technique is frequently used by programmers, and this is useful in small programs. However, the probability of tracing back to the fault decreases as the program size increases, because the number of potential backward paths may become too large.
- Often, software engineers notice other previously undetected problems while debugging and applying a fix. These newly discovered faults should not be fixed along with the fix in focus. This is because the software engineer may not have a full understanding of the part of the code responsible for the new fault. The best way to deal with such a situation is to file a CR. A new CR gives the programmer an opportunity to discuss the matter with other team members and software architects and to get their approval on a suggestion made by the programmer. Once the CR is approved, the software engineer must file a defect in the defect tracking database and may proceed with the fix. This process is cumbersome, and it interrupts the debugging process, but it is useful for very critical projects. However, programmers often do not follow this because of a lack of a procedure to enforce it.
- The objective of debugging is to precisely identify the

**A Debugging Heuristic** cause of a failure. Once the cause is identified, corrective measures are taken to

<!-- p.102 -->
- UNIT TESTING fix the fault. Debugging is conducted by programmers, preferably by those who wrote the code, because the programmer is the best person to know the source code well enough to analyze the code efficiently and effectively. Debugging is usually a time consuming and error-prone process, which is generally performed under stress. Debugging involves a combination of systematic evaluation, intuition, and, sometimes, a little bit of luck. Given a symptom of a problem, the purpose is to isolate and determine its specific cause. The following heuristic may be followed to isolate and correct it:

**Step 1:**
- Reproduce the symptom(s).
- Read the troubleshooting guide of the product. This guide may include conditions and logs, produced by normal code, or diagnostics code specifically written for troubleshooting purpose that can be turned on.
- Try to reproduce the symptoms with diagnostics code turned on.
- Gather all the information and conduct causal analysis The goal of causal analysis is to identify the root cause of the problem and initiate actions so that the source of defects is eliminated.

**Step 2:**
- Formulate some likely hypotheses for the cause of the problem based on the causal analysis.

**Step 3:**
- Develop a test scenario for each hypothesis to be proved or disproved.
- This is done by designing test cases to provide unambiguous results related to a hypothesis. The test cases may be static (reviewing code and documentation) and/or dynamic in nature. Preferably, the test cases are nondestructive, have low cost, and need minimum additional hardware needs. A test case is said to be destructive if it destroys the hardware setup. For example, cutting a cable during testing is called destructive testing.

**Step 4:**
- Prioritize the execution of test cases. Test cases corresponding to the highly probable hypotheses are executed first. Also, the cost factor cannot be overlooked. Therefore, it is desirable to execute the low-cost test cases first followed by the more expensive ones. The programmer needs to consider both factors.

**Step 5:**
- Execute the test cases in order to find the cause of a symptom. After executing a test case, examine the result for new evidence. If the test result shows that a particular hypothesis is promising, test data are refined in an attempt to isolate the defect. If necessary, go back to earlier steps or eliminate a particular hypothesis.

**Step 6:**
- Fix the problem.
- Fixing the problem may be a simple task, such as adding a line of code or changing a variable in a line of code, or a more complex task such as modifying several lines of code or designing a new unit. In the complex case, defect fixing is a rigorous activity.
- If code review has already been completed for the module which received a fix, then code review must be done once again to avoid

<!-- p.103 -->
- 3.7 UNIT TESTING IN EXTREME PROGRAMMING any side effects (collateral damage) due to the changes effected in the module.
- After a possible code review, apply the fix.
- Retest the unit to confirm that the actual cause of failure had been found. The unit is properly debugged and fixed if tests show that the observed failure does not occur any more.
- If there are no dynamic unit test cases that reveal the problem, then add a new test case to the dynamic unit testing to detect possible reoccurrences or other similar problems.
- For the unit under consideration, identify all the test cases that have passed. Now, perform a regression test on the unit with those test cases to ensure that new errors have not been introduced. That is why it is so important to have archived all the test cases that have been designed for a unit. Thus, even unit-level test cases must be managed in a systematic manner to reduce the cost of software development.

**Step 7:**
- Document the changes which have been made. Once a defect is fixed, the following changes are required to be applied:
- Document the changes in the source code itself to reflect the change.
- Update the overall system documentation.
- Changes to the dynamic unit test cases.
- File a defect in the defect tracking database if the problem was found after the code was checked in to the version control system.

#### UNIT TESTING IN EXTREME PROGRAMMING
A TDD approach to code development is used in the XP methodology [22, 23]. The key aspect of the TDD approach is that a programmer writes low-level tests before writing production code. This is referred to as test first [24] in software development. Writing test-driven units is an important concept in the XP methodology. In
XP, a few unit tests are coded first, then a simple, partial system is implemented to pass the tests. Then, one more new unit test is created, and additional code is written to pass the new test, but not more, until a new unit test is created. The process is continued until nothing is left to test. The process is illustrated in Figure 3.3 and outlined below:

**Step 1:**
- Pick a requirement, that is, a story.

**Step 2:**
- Write a test case that will verify a small part of the story and assign a fail verdict to it.

**Step 3:**
- Write the code that implements a particular part of the story to pass the test.

**Step 4:**
- Execute all tests.

<!-- p.104 -->
- UNIT TESTING
- Story
- Understand
- Add a single test
- Add code for the test
- Execute all tests
- Fail
- Pass
Rework on code
- Results
- No
- Story
- Yes complete
- Next story
- Test-first process in XP. (From ref. 24. © 2005 IEEE.)
Figure 3.3

**Step 5:**
- Rework the code, and test the code until all tests pass.

**Step 6:**
- Repeat steps 2–5 until the story is fully implemented.
- The simple cycle in Figure 3.3 shows that, at the beginning of each cycle, the intention is for all tests to pass except the newly added test case. The new test case is introduced to drive the new code development. At the end of the cycle, the programmer executes all the unit tests, ensuring that each one passes and, hence, the planned task of the code still works. A TDD developer must follow the three laws proposed by Robert C. Martin [25]:
- One may not write production code unless the first failing unit test is written.
- One may not write more of a unit test than is sufficient to fail.
- One may not write more production code than is sufficient to make the failing unit test pass.
These three laws ensure that one must write a portion of a unit test that fails and then write just enough production code to make that unit test pass. The goal of these three laws is not to follow them strictly—it is to decrease the interval between writing unit tests and production code.
- Creating unit tests helps a developer focus on what needs to be done. Requirements, that is, user stories, are nailed down firmly by unit tests. Unit tests are released into the code repository along with the code they test. Code without unit tests may not be released. If a unit test is discovered to be missing, it must be created immediately. Creating unit tests independently before coding sets up checks and balances and improves the chances of getting the system right the first time.

<!-- p.105 -->
- 3.8 JUNIT: FRAMEWORK FOR UNIT TESTING
Unit tests provide a safety net of regression tests and validation tests so that XP programmers can refactor and integrate effectively.
- In XP, the code is being developed by two programmers working together side by side. The concept is called pair programming. The two programmers sit side by side in front of the monitor. One person develops the code tactically and the other one inspects it methodically by keeping in mind the story they are implementing.
It is similar to the two-person inspection strategy proposed by Bisant and Lyle
[26]. Code inspection is carried out by an author–examiner pair in discrete steps, examining a small part of the implementation of the story in isolation, which is key to the success of the code review process.

#### JUNIT: FRAMEWORK FOR UNIT TESTING
The JUnit is a unit testing framework for the Java programming language designed by Kent Beck and Erich Gamma. Experience gained with JUnit has motivated the development of the TDD [22] methodology. The idea in the JUnit framework has been ported to other languages, including C# (NUnit), Python (PyUnit), Fortran (fUnit) and C++ (CPPUnit). This family of unit testing frameworks is collectively referred to as xUnit. This section will introduce the fundamental concepts of JUnit to the reader.
- Suppose that we want to test the individual methods of a class called PlanetClass. Let Move() be a method in PlanetClass such that Move() accepts only one input parameter of type integer and returns a value of type integer. One can follow the following steps, illustrated using pseudocode in Figure 3.4, to test Move():
- Create an object instance of PlanetClass. Let us call the instance Mars.
- Now we are interested in testing the method Move() by invoking it on object Mars.
- Select a value for all the input parameters of Move()—this function has just one input parameter. Let us represent the input value to Move() by x.
- Know the expected value to be returned by Move(). Let the expected returned value be y.
:
Planet Mars = new Planet(); // Instantiate class Planet to create
- // an object Mars.
x = ... ; // Select a value for x.
y = ... ; // The expected value to be returned by the call Move(x).
z = Mars.Move(x); // Invoke method Mars() on object Mars.
if (z == y) print("Test passed");
else print("Test failed.");
:
Figure 3.4
- Sample pseudocode for performing unit testing.

<!-- p.106 -->
- UNIT TESTING
- Invoke method Move() on object Mars with input value x. Let z denote the value returned by Move().
- Now compare y with z. If the two values are identical, then the method
- Move() in object Mars passes the test. Otherwise, the test is said to have failed.
In a nutshell, the five steps of unit testing are as follows:
- Create an object and select a method to execute.
- Select values for the input parameters of the method.
- Compute the expected values to be returned by the method.
- Execute the selected method on the created object using the selected input values.
- Verify the result of executing the method.
- Performing unit testing leads to a programmer consuming some resources, especially time. Therefore, it is useful to employ a general programming framework to code individual test cases, organize a set of test cases as a test suite, initialize a test environment, execute the test suite, clean up the test environment, and record the result of execution of individual test cases. In the example shown in Figure 3.4, creating the object Mars is a part of the initialization process. The two print()
statements are examples of recording the result of test execution. Alternatively, one can write the result of test execution to a file.
- The JUnit framework has been developed to make test writing simple. The framework provides a basic class, called TestCase, to write test cases. Programmers need to extend the TestCase class to write a set of individual test cases. It may be noted that to write, for example, 10 test cases, one need not write 10 subclasses of the class TestCase. Rather, one subclass, say MyTestCase, of TestCase, can contain
10 methods—one for each test case.
- Programmers need to make assertions about the state of objects while extending the TestCase class to write test cases. For example, in each test case it is required to compare the actual outcome of a computation with the expected outcome. Though an if() statement can be used to compare the equality of two values or two objects, it is seen to be more elegant to write an assert statement to achieve the same. The class TestCase extends a utility class called Assert in the JUnit framework. Essentially, the Assert class provides methods, as explained in the following, to make assertions about the state of objects created and manipulated while testing.
- assertTrue(Boolean condition): This assertion passes if the condition is true; otherwise, it fails.
assertEquals(Object expected, Object actual): This assertion passes if the expected and the actual objects are equal according to the equals() method;
otherwise, the assertion fails.
assertEquals(int expected, int actual): This assertion passes if expected and actual are equal according to the = = operator; otherwise, the assertion

<!-- p.107 -->
- 3.8 JUNIT: FRAMEWORK FOR UNIT TESTING fails. For each primitive type int, float, double, char, byte, long, short, and boolean, the assertion has an overloaded version.
assertEquals(double expected, double actual, double tolerance): This asser- tion passes if the absolute value of the difference between expected and actual is less than or equal to the tolerance value; otherwise, the assertion fails. The assertion has an overloaded version for float inputs.
assertSame(Object expected, Object actual): This assertion passes if the expected and actual values refer to the same object in memory; otherwise, the assertion fails.
assertNull(Object testobject): This assertion passes if testobject is null; oth- erwise the assertion fails.
assertFalse(Boolean condition): This is the logical opposite of assertTrue().
- The reader may note that the above list of assertions is not exhaustive. In fact, one can build other assertions while extending the TestCase class. When an assertion fails, a programmer may want to know immediately the nature of the failure. This can be done by displaying a message when the assertion fails. Each assertion method listed above accepts an optional first parameter of type String—if the assertion fails, then the String value is displayed. This facilitates the programmer to display a desired message when the assertion fails. As an aside, upon failure, the assertEquals() method displays a customized message showing the expected value and the actual value. For example, an assertEquals() method can display the following:
junit.framework.AssertionFailedError: expected: <2006> but
- was:<2060>.
- At this point it is interesting to note that only failed tests are reported. Failed tests can be reported by various means, such as displaying a message, displaying an identifier for the test case, and counting the total number of failed test cases. Essentially, an assertion method throws an exception, called AssertionFailedError, when the assertion fails, and JUnit catches the exception. The code shown in Figure 3.5 illustrates how the assertTrue() assertion works: When the JUnit framework catches an exception, it records the fact that the assertion failed and proceeds to the next test case. Having executed all the test cases, JUnit produces a list of all those tests that have failed.
- In Figure 3.6, we show an example of a test suite containing two test cases.
In order to execute the two test cases, one needs to create an object instance of static public void assertTrue(Boolean condition) {
- if (!condition) throw new AssertionFailedError();
}
Figure 3.5
- The assertTrue() assertion throws an exception.

<!-- p.108 -->
- UNIT TESTING import TestMe; // TestMe is the class whose methods are going
- //to be tested.
import junit.framework.*; // This contains the TestCase class.
public class MyTestSuite
- extends
- TestCase { // Create a subclass
- //of TestCase public void MyTest1() { // This method is the first test case
- TestMe object1 = new TestMe( ... ); // Create an
- //instance of TestMe with
- //desired parameters int x = object1.Method1(...); // invoke Method1
- //on object1 assertEquals(365, x); // 365 and x are expected and
- //actual values, respectively
- } public void MyTest2() { // This method is the second test case
- TestMe object2 = new TestMe( ... ); // Create another
- //instance of TestMe
- //with desired parameters double y = object2.Method2(...); // invoke Method2
- //on object2 assertEquals(2.99, y, 0.0001d); // 2.99 is the expected
- // value; y is the actual
- // value; 0.0001 is tolerance
- // level
- }
}
Figure 3.6
- Example test suite.
MyTestSuite and invoke the two methods MyTest1() and MyTest2(). Whether or not the two methods, namely Method1() and Method()2, are to be invoked on two different instances of the class TestMe depends on the individual objectives of those two test cases. In other words, it is the programmer who decides whether or not two instances of the class TestMe are to be created.
- This section is by no means a thorough exposition of the capabilities of the
JUnit framework. Readers are referred to other sources, such as JUnit Recipes by
Rainsberger [27] and Pragmatic Unit Testing by Hunt and Thomas [28]. In addition, tools such as Korat [29], Symstra [30], and Eclat [31] for Java unit testing are being developed and used by researchers.

#### TOOLS FOR UNIT TESTING
Programmers can benefit from using tools in unit testing by reducing testing time without sacrificing thoroughness. The well-known tools in everyday life are an editor, a compiler, an operating system, and a debugger. However, in some cases,

<!-- p.109 -->
- 3.9 TOOLS FOR UNIT TESTING the real execution environment of a unit may not be available to a programmer while the code is being developed. In such cases, an emulator of the environment is useful in testing and debugging the code. Other kinds of tools that facilitate effective unit testing are as follows:
- 1. Code Auditor: This tool is used to check the quality of software to ensure that it meets some minimum coding standards. It detects violations of programming, naming, and style guidelines. It can identify portions of code that cannot be ported between different operating systems and processors. Moreover, it can suggest improvements to the structure and style of the source code. In addition, it counts the number of LOC which can be used to measure productivity, that is, LOC produced per unit time, and calculate defect density, that is, number of defects per
KLOC.
- 2. Bound Checker: This tool can check for accidental writes into the instruction areas of memory or to any other memory location outside the data storage area of the application. This fills unused memory space with a signature pattern (distinct binary pattern) as a way of determining at a later time whether any of this memory space has been overwritten. The tool can issue diagnostic messages when boundary violations on data items occur. It can detect violation of the boundaries of array, for example, when the array index or pointer is outside its allowed range. For example, if an array z is declared to have a range from z[0] to z[99], it can detect reads and writes outside this range of storage, for example, z[−3]
or z[10].
- 3. Documenters: These tools read source code and automatically generate descriptions and caller/callee tree diagram or data model from the source code.
- 4. Interactive Debuggers: These tools assist software developers in implementing different debugging approaches discussed in this chapter. These tools should have the trace-back and breakpoint capabilities to enable the programmers to understand the dynamics of program execution and to identify problem areas in the code. Breakpoint debuggers are based on deductive logic. Breakpoints are placed according to a heuristic analysis of code [32]. Another popular kind of debugger is known as omniscient debugger (ODB), in which there is no deduction. It simply follows the trail of "bad" values back to their source—no "guessing" where to put the breakpoints. An ODB is like "the snake in the grass," that is, if you see a snake in the grass and you pull its tail, sooner or later you get to its head. In contrast, breakpoint debuggers suffer from the "lizard in the grass" problem, that is, when you see the lizard and grab its tail, the lizard breaks off its tail and gets away [33].
- 5. In-Circuit Emulators: An in-circuit emulator, commonly known as ICE, is an invaluable software development tool in embedded system design. It provides a high-speed Ethernet connection between a host debugger and a target microprocessor, enabling developers to perform common source-level debugging activities, such as watching memory and controlling large numbers of registers, in a matter of seconds. It is vital for board bring-up, solving complex problems, and manufacturing or testing of products. Many emulators have advanced features, such as

<!-- p.110 -->
- UNIT TESTING performance analysis, coverage analysis, buffering of traces, and advance trigger and breakpoint possibilities.
- 6. Memory Leak Detectors: These tools test the allocation of memory to an application which requests for memory, but fails to deallocate. These detect the following overflow problems in application programs:
- Illegal read, that is, accesses to memory which is not allocated to the application or which the application is not authorized to access.
- Reads memory which has not been initialized.
- Dynamic memory overwrites to a memory location that has not been allo- cated to the application.
- Reading from a memory location not allocated, or not initialized, prior to the read operation.
- The tools watch the heap, keep track of heap allocations to applications, and detect memory leaks. The tools also build profiles of memory use, for example, which line-of-code source instruction accesses a particular memory address.
- 7. Static Code (Path) Analyzer: These tools identify paths to test, based on the structure of the code such as McCabe's cyclomatic complexity measure (Table 3.3). Such tools are dependent on source language and require the source code to be recompiled with the tool. These tools can be used to improve productivity, resource management, quality, and predictability by providing complexity measurement metrics.
- 8. Software Inspection Support: Tools can help schedule group inspections.
These can also provide status of items reviewed and follow-up actions and distribute the reports of problem resolution. They can be integrated with other tools, such as static code analyzers.
- 9. Test Coverage Analyzer: These tools measure internal test coverage, often expressed in terms of the control structure of the test object, and report the coverage metric. Coverage analyzers track and report what paths were exercised during dynamic unit testing. Test coverage analyzers are powerful tools that increase confidence in product quality by assuring that tests cover all of the structural parts of a unit or a program. An important aspect in test coverage analysis is to identify parts of source code that were never touched by any dynamic unit test. Feedback from the coverage reports to the source code makes it easier to design new unit test cases to cover the specific untested paths.
- 10. Test Data Generator: These tools assist programmers in selecting test data that cause a program to behave in a desired manner. Test data generators can offer several capabilities beyond the basics of data generation:
- They have generate a large number of variations of a desired data set based on a description of the characteristics which has been fed into the tool.
- They can generate test input data from source code.
- They can generate equivalence classes and values close to the boundaries.
- They can calculate the desired extent of boundary value testing.

<!-- p.111 -->
- 3.9 TOOLS FOR UNIT TESTING
TABLE 3.3
- McCabe Complexity Measure
McCabe's complexity measure is based on the cyclomatic complexity of a programe graph for a module. The metric can be computed using the formula v = e −n + 2, where v = cyclomatic complexity of graph, e = number of edges (program flow between nodes)
n = number of nodes (sequential group of program statements)
If a strongly connected graph is constructed (one in which there is an edge between the exit node and the entry node), the calculation is v = e −n + 1.
Example: A program graph, illustrated below, is used to depict control flow. Each circled node represents a sequence of program statements, and the flow of control is represented by directed edges. For this graph the cyclomatic complexity is v = 9 − 8 + 2 = 3
- n = 8 e = 9
Source: From ref. 6.
- They can estimate the likelihood of the test data being able to reveal faults.
- They can generate data to assist in mutation analysis.
- Automatic generation of test inputs is an active area of research. Several tools, such as CUTE [34], DART [35], and EGT system [36], have been developed by researchers to improve test coverage.
- 11. Test Harness: This class of tools supports the execution of dynamic unit tests by making it almost painless to (i) install the unit under test in a test environment, (ii) drive the unit under test with input data in the expected input format, (iii)
generate stubs to emulate the behavior of subordinate modules, and (iv) capture the actual outcome as generated by the unit under test and log or display it in a usable form. Advanced tools may compare the expected outcome with the actual outcome and log a test verdict for each input test data.
- 12. Performance Monitors: The timing characteristics of software components can be monitored and evaluated by these tools. These tools are essential for any real-time system in order to evaluate the performance characteristics of the system, such as delay and throughput. For example, in telecommunication systems, these tools can be used to calculate the end-to-end delay of a telephone call.

<!-- p.112 -->
- UNIT TESTING
- 13. Network Analyzers: Network operating systems such as software that run on routers, switches, and client/server systems are tested by network analyzers.
These tools have the ability to analyze the traffic and identify problem areas.
Many of these networking tools allow test engineers to monitor performance metrics and diagnose performance problems across the networks. These tools are enhanced to improve the network security monitoring (NSM) capabilities to detect intrusion [37].
- 14. Simulators and Emulators: These tools are used to replace the real software and hardware that are currently not available. Both kinds of tools are used for training, safety, and economy reasons. Some examples are flight simulators, terminal emulators, and emulators for base transceiver stations in cellular mobile networks. These tools are bundled with traffic generators and performance analyzers in order to generate a large volume of input data.
- 15. Traffic Generators: Large volumes of data needed to stress the interfaces and the integrated system are generated by traffic generators. These produce streams of transactions or data packets. For example, in testing routers, one needs a traffic that simulates streams of varying size Internet Protocol (IP) packets arriving from different sources. These tools can set parameters for mean packet arrival rate, duration, and packet size. Operational profiles can be used to generate traffic for load and stability testing.
- 16. Version Control: A version control system provides functionalities to store a sequence of revisions of the software and associated information files under development. A system release is a collection of the associated files from a version control tool perspective. These files may contain source code, compiled code, documentation, and environment information, such as version of the tool used to write the software. The objective of version control is to ensure a systematic and traceable software development process in which all changes are precisely managed, so that a software system is always in a well-defined state. With most of the version control tools, the repository is a central place that holds the master copy of all the files.
- The configuration management system (CMS) extends the version control from software and documentation to control the changes made to hardware, firmware, software, documentation, test, test fixtures, test documentation, and execution environments throughout the development and operational life of a system. Therefore, configuration management tools are larger, better variations of version control tools.
The characteristics of the version control and configuration management tools are as follows:
- Access Control: The tools monitor and control access to components.
- One can specify which users can access a component or group of com- ponents. One can also restrict access to components currently undergoing modification or testing.
- Cross Referencing: The tools can maintain linkages among related com- ponents, such as problem reports, components, fixes, and documentations.

<!-- p.113 -->
- 3.10 SUMMARY
- One can merge files and coordinate multiple updates from different versions to produce one consolidated file.
- Tracking of Modifications: The tools maintain records of all modifi- cations to components. These also allow merging of files and coordinate multiple updates from different versions to produce one consolidated file.
- These can track similarities and differences among versions of code, docu- mentation, and test libraries. They also provide an audit trail or history of the changes from version to version.
- Release Generation: The tools can automatically build new system releases and insulate the development, test, and shipped versions of the product.
- System Version Management: The tools allow sharing of common com- ponents across system versions and controlled use of system versions. They support coordination of parallel development, maintenance, and integration of multiple components among several programmers or project teams. They also coordinate geographically dispersed development and test teams.
- Archiving: The tools support automatic archiving of retired components and system versions.

#### SUMMARY
This chapter began with a description of unit-level testing, which means identifying faults in a program unit analyzed and executed in isolation. Two complementary types of unit testing were introduced: static unit testing and dynamic unit testing. Static unit testing involves visual inspection and analysis of code, whereas a program unit is executed in a controlled manner in dynamic unit testing.
- Next, we described a code review process, which comprises six steps: readiness, preparation, examination, rework, validation, and exit. The goal of code review is to assess the quality of the software in question, not the quality of the process used to develop the product. We discussed a few basic metrics that can be collected from the code review process. Those metrics facilitate estimation of review time and resources required for similar projects. Also, the metrics make code review visible to the upper management and allow upper management to be satisfied with the viability of code review as a testing tool.
- We explained several preventive measures that can be taken during code development to reduce the number of faults in a program. The preventive measures were presented in the form of a set of guidelines that programmers can follow to construct code. Essentially, the guidelines focus on incorporating suitable mechanisms into the code.
- Next, we studied dynamic unit testing in detail. In dynamic unit testing, a program unit is actually executed, and the outcomes of program execution are observed. The concepts of test driver and stubs were explained in the context of a unit under test. A test driver is a caller of the unit under test and all the

<!-- p.114 -->
- UNIT TESTING
"dummy modules" called by the unit are known as stubs. We described how mutation analysis can be used to locate weaknesses in test data used for unit testing.
Mutation analysis should be used in conjunction with traditional unit testing techniques such as domain analysis or data flow analysis. That is, mutation testing is not an alternative to domain testing or data flow analysis.
- With the unit test model in place to reveal defects, we examined how programmers can locate faults by debugging a unit. Debugging occurs as a consequence of a test revealing a defect. We discussed three approaches to debugging: brute force, cause elimination, and backtracking. The objective of debugging is to precisely identify the cause of a failure. Given the symptom of a problem, the purpose is to isolate and determine its specific cause. We explained a heuristic to perform program debugging.
- Next, we explained dynamic unit testing is an integral part of the XP software development process. In the XP process, unit tests are created prior to coding—this is known as test first. The test-first approach sets up checks and balances to improve the chances of getting things right the first time. We then introduced the JUnit framework, which is used to create and execute dynamic unit tests.
- We concluded the chapter with a description of several tools that can be useful in improving the effectiveness of unit testing. These tools are of the following types: code auditor, bound checker, documenters, interactive debuggers, in-circuit emulators, memory leak detectors, static code analyzers, tools for software inspection support, test coverage analyzers, test data generators, tools for creating test harness, performance monitors, network analyzers, simulators and emulators, traffic generators, and tools for version control.

#### LITERATURE REVIEW
The Institute of Electrical and Electronics Engineers (IEEE) standard 1028-1988 (IEEE Standard for Software Reviews and Audits: IEEE/ANSI Standard) describes the detailed examination process for a technical review, an inspection, a software walkthrough, and an audit. For each of the examination processes, it includes an objective, an abstract, special responsibilities, program input, entry criteria, procedures, exit criteria, output, and auditability.
- Several improvements on Fagan's inspection techniques have been proposed by researchers during the past three decades. Those proposals suggest ways to enhance the effectiveness of the review process or to fit specific application domains. A number of excellent articles address various issues related to software inspection as follows:
- S. Biffl, and M. Halling, "Investigating the Defect Effectiveness and Cost
- Benefit of Nominal Inspection Teams," IEEE Transactions on Software
- Engineering, Vol. 29, No. 5, May 2003, pp. 385–397.
- A. A. Porter and P. M. Johnson, "Assessing Software Review Meeting:
- Results of a Comparative Analysis of Two Experimental Studies," IEEE

<!-- p.115 -->
- LITERATURE REVIEW
- Transactions on Software Engineering, Vol. 23, No. 3, March 1997, pp.
- A. A. Porter, H. P. Siy, C. A. Toman, and L. G. Votta, "An Experiment to Assess the Cost-Benefits of Code Inspection in Large Scale Software
- Development," IEEE Transactions on Software Engineering, Vol. 23, No.
- 6, June 1997, pp. 329–346.
- A. A. Porter and L. G. Votta, "What Makes Inspection Work," IEEE Software,
- Vol. 14, No. 5, May 1997, pp. 99–102.
- C. Sauer, D. Jeffery, L. Land, and P. Yetton, "The Effectiveness of Soft- ware Development Technical Reviews: A Behaviorally Motivated Program of Search," IEEE Transactions on Software Engineering, Vol. 26, No. 1,
- January 2000, pp. 1–14.
- An alternative non-execution-based technique is formal verification of code.
Formal verification consists of mathematical proofs to show that a program is correct. The two most prominent methods for proving program properties are those of Dijkstra and Hoare:
- E. W. Dijkstra, A Discipline of Programming, Prentice-Hall, Englewood
- Cliffs, NJ, 1976.
- C. A. R. Hoare, "An Axiomatic Basis of Computer Programming," Commu- nications of the ACM , Vol. 12, No. 10, October 1969, pp. 576–580.
Hoare presented an axiomatic approach in which properties of program fragments are described using preconditions and postconditions. An example statement with a precondition and a postcondition is {PRE} P {POST}, where PRE is the precondition, POST is the postcondition, and P is the program fragment. Both PRE and POST are expressed in first-order predicate calculus, which means that they can include the universal quantifier ∀("for all") and existential quantifier ∃("there exists"). The interpretation of the above statement is that if the program fragment
P starts executing in a state satisfying PRE, then if P terminates, P will do so in a state satisfying POST.
- Hoare's logic led to Dijkstra's closely related "calculus of programs," which is based on the idea of weakest preconditions. The weakest preconditions R with respect to a program fragment P and a postcondition POST is the set of all states that, when subject to P, will terminate and leave the state of computation in POST.
The weakest precondition is written as WP(P, POST).
- While mutation testing systematically implants faults in programs by applying syntactic transformations, perturbation testing is performed to test a program's robustness by changing the values of program data during run time, so that the subsequent execution will either fail or succeed. Program perturbation is based on three parts of software hypothesis as explained in the following:
- Execution: A fault must be executed.
- Infection: The fault must change the data state of the computation directly after the fault location.

<!-- p.116 -->
- UNIT TESTING
- Propagation: The erroneous data state must propagate to an output vari- able.
- In the perturbation technique, the programmer injects faults in the data state of an executing program and traces the injected faults on the program's output.
A fault injection is performed by applying a perturbation function that changes the program's data state. A perturbation function is a mathematical function that takes a data state as its input, changes the data state according to some specified criteria, and produces a modified data state as output. For the interested readers, two excellent references on perturbation testing are as follows:
- M. A. Friedman and J. M. Voas, Software Assessment—Reliability, Safety,
- Testability, Wiley, New York, 1995.
- J. M. Voas and G. McGraw, Software Fault Injection—Inoculating Programs
- Against Errors, Wiley, New York, 1998.
- The paper by Steven J. Zeil ("Testing for Perturbation of Program Statement," IEEE Transactions on Software Engineering, Vol. 9, No. 3, May 1983, pp. 335–346) describes a method for deducing sufficient path coverage to ensure the absence of prescribed errors in a program. It models the program computation and potential errors as a vector space. This enables the conditions for nondetection of an error to be calculated. The above article is an advanced reading for students who are interested in perturbation analysis.
- Those readers actively involved in software configuration management (SCM) systems or interested in a more sophisticated treatment of the topic must read the article by Jacky Estublier, David Leblang, Andr´e V. Hoek, Reidar
Conradi, Geoffrey Clemm, Walter Tichy, and Darcy Wiborg-Weber ("Impact of Software Engineering Research on the Practice of Software Configuration
Management," ACM Transactions on Software Engineering and Methodology,
Vol. 14, No. 4, October 2005, pp. 383–430). The authors discussed the evolution of software configuration management technology, with a particular emphasis on the impact that university and industrial research has had along the way. This article creates a detailed record of the critical value of software configuration management research and illustrates the research results that have shaped the functionality of SCM systems.

#### REFERENCES
1. M. E. Fagan. Design and Code Inspections to Reduce Errors in Program Development. IBM Systems
- Journal, July 1976, pp. 182–211; reprinted 1999, pp. 258–287.
2. E. Yourdon. Structured Walkthroughs. Prentice-Hall, Englewood Cliffs, NJ, 1979.
3. D. Parnas and M. Lawford. The Role of Inspection in Software Quality Assurance. IEEE Transac-
- tions on Software Engineering, August 2003, pp. 674–676.
4. G. Myers. A Controlled Experimentat in Program Testing and Code Walk-throughs/Inspections.
- Communications of the ACM , September 1978, pp. 760–768.
5. H. Sutter and A. Alexandrescu. C++ Coding Standards: 101 Rules, Guidelines, and Best Practices.
- Addison-Wesley, Reading, MA, 2004.

<!-- p.117 -->
- REFERENCES
6. T. J. McCabe. A Complexity Measure. IEEE Transactions on Software Engineering, December
- 1976, pp. 308–320.
7. A. Davis. Disecting Error Messages. Dr. Dobb's Journal, June 2005, pp. 34–41.
8. T. Budd and F. Sayward. Users Guide to the Pilot Mutation System, Technical Report 114. Depart-
- ment of Computer Science, Yale University, 1977.
9. R. A. DeMillo, R. J. Lipton, and F. Sayward. Hints on Test Data Selection: Help for the Practicing
- Programmer. IEEE Computer, April 1978, pp. 34–41.
10. R. G. Hamlet. Testing Programs with the Aid of Compiler. IEEE Transactions on Software Engi-
- neering, July 1977, pp. 279–290.
11. A. J. Offutt. Investigations of the Software Testing Coupling Effect. ACM Transactions on Software
- Engineering Methodology, January 1992, pp. 3–18.
12. K. S. H. T. Wah. A Theoretical Study of Fault Coupling. Journal of Software Testing, Verification,
- and Reliability, March 2000, pp. 3–46.
13. R. Geist, A. J. Offutt, and F. Harris. Estimation and Enhancement of Real-Time Software Reliability
- through Mutation Analysis. IEEE Transactions on Computers, May 1992, pp. 550–558.
14. A. J. Offutt and J. Pan. Automatically Detecting Equivalent Mutants and Infeasible Paths. Journal
- of Software Testing, Verification, and Reliability, September 1997, pp. 165–192.
15. R. A. DeMillo, D. S. Guindi, K. N. King, W. M. McCracken, and A. J. Offutt. An Extended
- Overview of the Mothra Software Testing Environment. In Proceedings of the Second Workshop on Software Testing, Verification, and Analysis, Banff, Alberta. IEEE Computer Society Press,
- New York, July 1988, pp. 142–151.
16. P. Chevalley and P. Thevenod-Fosse. A Mutation Analysis Tool for Java Programs. International
- Journal on Software Tools for Technology Transfer (STTT), Springer Berlin /Heidelberg, November
- 2003, pp. 90–103.
17. A. Kolawa. Mutation Testing: A New Approach to Automatic Error-Detection. STAR-EAST,
- www.StickyMinds.com, 1999.
18. P. G. Frankl and E. J. Weyuker. An Applicable Family of Data Flow Testing Criteria. IEEE
- Transactions on Software Engineering, March 1993, pp. 202–213.
19. A. P. Mathur and W. E. Wong. An Empirical Comparison of Data Flow and Mutation-Based Test
- Adequacy Criteria. Journal of Software Testing, Analysis, and Verification, March 1994, pp. 9–31.
20. G. Myers. The Art of Software Testing, 2nd ed. Wiley, New York, 2004.
21. R. S. Pressman. Software Engineering: A Practitioner's Approach. McGraw-Hill, New York, 2005.
22. K. Beck. Test-Driven Development. Addison-Wesley, Reading, MA, 2003.
23. R. Jeffries and G. Melnik. TDD: The Art of Fearless Programming. IEEE Software, May/June 2007,
- pp. 24–30.
24. H. Erdogmus, M. Morisio, and M. Torchiano. On the Effectiveness of the Test-First Approach to
- Programming. IEEE Transactions on Software Engineering, March 2005, pp. 226–237.
25. R. C. Martin. Professionalism and Test-Driven Development. IEEE Software, May/June 2007, pp.
26. D. B. Bisant and J. R. Lyle. Two Person Inspection Method to Improve Programming Productivity.
- IEEE Transactions on Software Engineering, October 1989, pp. 1294–1304.
27. J. B. Rainsberger. JUnit Recipes. Manning Publications, Greenwich, Connecticut 2005.
28. A. Hunt and D. Thomas. Pragmatic Unit Testing in Java with JUnit. The Pragmatic Bookshelf,
- Lewisville, Texas, 2004.
29. C. Boyapati, S. Khurshid, and D. Marinov. Korat: Automated Testing Based on Java Predicates.
- Paper presented at the ACM International Symposium on Software Testing and Analysis (ISSTA),
- Rome, Italy, 2002, pp. 123–133.
30. T. Xie, D. Marinov, W. Schulte, and D. Notkin. Symstra: A Framework for Generating
- Object-Oriented Unit Tests using Symbolic Execution. In Proceedings of the 11th International
- Conference on Tools and Algorithms for the Construction and Analysis of Systems, Edinburgh,
- U.K., Springer Berlin/Hiedelberg, 2005, pp. 365–381.
31. C. Pacheco and M. D. Ernst. Eclat: Automatic Generation and Classification of Test Inputs. Paper
- presented at ECOOP 2005 Object-Oriented Programming, 19th European Conference, Glasgow,
- Scotland, July 2005, pp. 504–527.
32. D. Spinellis. Debuggers and Logging Frameworks. IEEE Software, September 2006, pp. 98–99.

<!-- p.118 -->
- UNIT TESTING
33. B. Lewis. Omniscient Debugging. Dr. Dobb's Journal, June 2005, pp. 16–24.
34. K. Sen, D. Marinov, and Gul Agha. CUTE: A Concolic Unit Testing Engine for C. In Proceedings
- of the 10th European Software Engineering Conference, held jointly with 13th ACM SIGSOFT
- International Symposium on Foundations of Software Engineering, Lisbon, Portugal, September
- 2005, pp. 263–272.
35. P. Godefroid, N. Klarlund, and K. Sen. DART: Directed Automated Random Testing. In Proceedings
- of the 2005 ACM SIGPLAN Conference on Programming Language Design and Implementation,
- Chicago IL, ACM Press, New York, 2005, pp. 213–223.
36. C. Cadar and D. Engler. Execution Generated Test Cases: How to Make Systems Code Crash Itself.
- Lecture Notes in Computer Science (LNCS), Vol. 3639, 2005, pp. 2–23.
37. R. Bejtlich. The Tao of Network Security Monitoring: Beyond Intrusion Detection. Addison-Wesley,
- Boston, MA, 2005.

**Exercises**
1. Study the Yourdon [2] concept of a design walkthrough and the IBM concept
- [1] of a design inspection. Discuss the similarities and the differences between them.
2. A software engineering group is developing a mission-critical software system
- that will launch laser-guided missiles to its destinations. This is a new kind of product that was never built by the company. As a quality assurance man- ager, which code review methodology—walkthrough or inspection—would you recommend? Justify your answer.
3. What size of a review team would you recommend for the project in exercise
- 2, and why? What are the different roles of each member of the review team?
- What groups should send representatives to participate in code review?
4. Suppose that the C programming language is chosen in the project in exercise
- 2. Recommend a detailed code review checklist to the review team.
5. In addition to code review, what other static unit testing techniques would you
- recommend for the project in exercise 3? Justify your answer.
6. Describe the special role of a recordkeeper.
7. Discuss the importance of code review rework and validation.
8. Draw a control flow graph for the following sample code. Determine the cyclo-
- matic complexity of the graph.
- (a) sum_of_all_positive_numbers(a, num_of_entries, sum)
- (b) sum = 0
- (c) init = 1
- (d) while(init <= num_of_entries)
- (e) if a[init] > 0
- (f) sum = sum + a[init]
endif
- (g) init = init + 1 endwhile
- (h) end sum_of_all_positive_numbers

<!-- p.119 -->
- REFERENCES
9. A test engineer generates 70 mutants of a program P and 150 test cases to test
- the program P. After the first iteration of mutation testing, the tester finds 58 dead mutants and 4 equivalent mutants. Calculate the mutation score for this test suite. Is the test suite adequate for program P? Should the test engineer develop additional test cases? Justify your answer.
10. There is some debate as to whether code should be compiled before it is
- reviewed and vice versa. Based on your experience, give an opinion on this matter.
11. Attempt to draw a control flow graph for a module that you have recently
- developed. Determine the cyclomatic complexity for the module. Is the module too complex?
12. For your current software project, conduct a formal code review as described
- in Section 3.2.
13. For your current software project, develop dynamic unit test cases for each of
- the units in the JUnit framework if the code is in Java or in an appropriate xUnit framework.
