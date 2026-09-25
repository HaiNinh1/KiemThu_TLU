# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 11: System Test Design

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 353–386 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.353 -->

#### System Test Design
- Many things difficult to design prove easy to perform.
- — Samuel Johnson

#### TEST DESIGN FACTORS
The central activity in test design is to identify inputs to and the expected outcomes from a system to verify whether the system possesses certain features. A feature is a set of related requirements. The test design activities must be performed in a planned manner in order to meet some technical criteria, such as effectiveness, and economic criteria, such as productivity. Therefore, we consider the following factors during test design: (i) coverage metrics, (ii) effectiveness, (iii) productivity, (iii) validation, (iv) maintenance, and (v) user skill. In the following, we give motivations for considering these factors.
- Coverage metrics concern the extent to which the DUT is examined by a test suite designed to meet certain criteria. Coverage metrics lend us two advantages.
First, these allow us to quantify the extent to which a test suite covers certain aspects, such as functional, structural, and interface of a system. Second, these allow us to measure the progress of system testing. The criteria may be path testing, branch testing, or a feature identified from a requirement specification.
- Each test case is given an identifier(s) to be associated with a set of requirements. This association is done by using the idea of a coverage matrix. A coverage matrix [Aij] is generated for the above idea of coverage [1]. The general structure of the coverage matrix [Aij] is represented as shown in Table 11.1, where Ti stands for the ith test case and Nj stands for the jth requirement to be covered; [Aij]
stands for coverage of the test case Ti over the tested element Nj. The complete set of test cases, that is, a test suite, and the complete set of tested elements of the coverage matrix are identified as Tc = {T1, T2, .., Tq} and Nc = {N1, N2, .., Np}, respectively.
- A structured test case development methodology must be used as much as possible to generate a test suite. A structured development methodology also minimizes maintenance work and improves productivity. Careful design of test cases
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.354 -->
- SYSTEM TEST DESIGN
TABLE 11.1
- Coverage Matrix [Aij ]
Test Case
- Requirement Identifier
Identifier
- N1
- N2
- Np
- T1
- A11
- A12
- A1p
- T2
- A21
- A22
- A2p
- T3
- A31
- A32
- A3p
- Tq
- Aq1
- Aq2
- Aqp in the early stages of test suite development ensures their maintainability as new requirements emerge. The correctness of the requirements is very critical in order to develop effective test cases to reveal defects. Therefore, emphasis must be put on identification and analysis of the requirements from which test objectives are derived. Test cases are created based on the test objectives. Another aspect of test case production is validation of the test cases to ensure that those are reliable. It is natural to expect that an executable test case meets its specification before it is used to examine another system. This includes ensuring that test cases have adequate error handling procedures and precise pass–fail criteria. We need to develop a methodology to assist the production, execution, and maintenance of the test suite. Another factor to be aware of is the potential users of the test suite. The test suite should be developed with these users in mind; the test suite must be easy to deploy and execute in other environments, and the procedures for doing so need to be properly documented. Our test suite production life cycle considers all six factors discussed above.

#### REQUIREMENT IDENTIFICATION
Statistical evidence gathered by Vinter [2] demonstrates the importance of requirements captured in the development of embedded real-time system projects. Vinter analyzed 1000 defects during his studies, out of which 23.9% of the defect reports stemmed from requirement issues, functionality 24.3%, component structure (the code) 20.9%, data 9.6%, implementation 4.3%, integration 5.2%, architecture 0.9%, testing 6.9%, and other 4.3%. Within those defect reports that were associated with requirements problems, Vinter argued that 48% could be classified as "misunderstanding." Typically, disagreement existed over the precise interpretation of a particular requirement. Missing constraints constitute 19% of the defect reports that stemmed from requirements problem while changed requirements account for
27%. A further 6% were classified as "other" issues. These statistical studies have inspired practitioners to advocate a new vision of requirements identification.
- Requirements are a description of the needs or desires of users that a system is supposed to implement. There are two main challenges in defining requirements.
First is to ensure that the right requirements are captured, which is essential for

<!-- p.355 -->
- 11.2 REQUIREMENT IDENTIFICATION meeting the expectations of the users. Requirements must be expressed in such a form that the users and their surrogates can easily review and confirm their correctness. Therefore, the "form" of a requirement is crucial to the communication between users (and their surrogates) and the representatives of a software development organization. Second is to ensure that the requirements are communicated unambiguously to the developers and testers so that there are no surprises when the system is delivered. A software development team may not be in charge of collecting the requirements from the users. For example, a team of marketing people may collect the requirements. In such a case, there may not be a direct link between the ultimate users and the technical teams, such as development team, system integration team, and system test team. It is undesirable for the teams to interpret the requirements in their own ways. There are two severe consequences of different teams interpreting a requirement in different ways. First, the development team and the system test team may have conflicting arguments about the quality of the product while analyzing the requirements before delivery. Second, the product may fail to meet the expectations of the users. Therefore, it is essential to have an unambiguous representation of the requirements and have it made available in a centralized place so that all the stakeholders have the same interpretation of the requirements [3].
- We describe a formal model to capture the requirements for review and analysis within an organization in order to achieve the above two goals. Figure 11.1 shows a state diagram of a simplified requirement life cycle starting from the submit state to the closed state. This transition model provides different phases of a requirement, where each phase is represented by a state. This model represents the life of a requirement from its inception to completion through the following states:
submit, open, review, assign, commit, implement, verification, and finally closed.
At each of these states certain actions are taken by the owner, and the requirement is moved to the next state after the actions are completed. A requirement may be moved to the decline state from any of the states open, review, assign, implement, and verification for several reasons. For example, a marketing manager may decide
- Submit
- Open
- Review
- Assign
- Decline
- Closed
- Verification
- Implement
- Commit
Figure 11.1
- State transition diagram of requirement.

<!-- p.356 -->
- SYSTEM TEST DESIGN that the implementation of a particular requirement may not generate revenue.
Therefore, the marketing manager may decline a requirement and terminate the development process.
- The state transition diagram showing the life cycle of an individual requirement can be easily implemented using a database system with a graphical user interface (GUI). One can customize any existing open-source tracking system to implement the requirement model described here [4]. The idea behind implementing the state transition diagram is to be able to track the requirements as these flow through the organization [5, 6]. A requirement schema is designed with different tabbed panes using commonly used GUI and database. Subsequently, requirements can be stored and queries generated for tracking and reporting the status of the requirements. A list of fields of the schema is given in Table 11.2. It is necessary to implement a secure access system for different users of the database. Customers
TABLE 11.2
- Requirement Schema Field Summary
Field Name
- Description requirement_id
- A unique identifier associated with the requirement title
- Title of the requirement; one-line summary of the requirement description
- Description of the requirement state
- Current state of the requirement; can take a value from the set
- {Submit, Open, Review, Assign, Commit, Implement, Verification,
- Closed, Decline} product
- Product name customer
- Name of customer who requested this requirement note
- Submitter's note; any additional information the submitter wants to provide that will be useful to marketing manager or director of software engineering software_release
- Assigned to a software release; software release number in which the requirement is desired to be available for end customer committed_release
- Software release number in which requirement will be available
- Priority of requirement; can take value from the set {high, normal} priority
- Severity of requirement; can take value from the set {critical, severity
- normal} marketing_justification
- Marketing justification for existence of requirement eng_comment
- Software engineering director's comment after review of requirement; comments useful when developing functional specification, coding, or unit testing time_to_implement
- Estimated in person-week; time needed to implement requirement, including developing functional specification, coding, unit, and integration testing eng_assigned
- Assigned to an engineer by software engineering director in order to review requirement functional_spec_title
- Functional specification title functional_spec_name
- Functional specification filename functional_spec_version
- Latest version of functional specification

<!-- p.357 -->
- 11.2 REQUIREMENT IDENTIFICATION
TABLE 11.2
- (Continued)
Field Name
- Description decline_note
- Explanation of why requirement is declined ec_number
- Engineering change (EC) document number attachment
- Attachment (if any)
tc_id
- Test case identifier; multiple test case identifiers can be entered; these values may be obtained automatically from test factory database
- Test case result; can take value from the set {Untested, Passed, tc_results
- Failed, Blocked, Invalid}; can be automatically obtained from test factory database verification_method
- Verification method; T—by testing; A—by analysis; D—by demonstration; I—by inspection verification_status
- Verification state (passed, failed, incomplete) of requirement.
- Compliance; can take value from the set {compliance, partial compliance
- compliance, noncompliance} testing_note
- Notes from test engineer; may contain explanation of analysis, inspection, or demonstration given to end customer by test engineer defect_id
- Defect identifier; value can be extracted from test factory database along with test results. If the tc_results field takes the value
- "failed," then the defect identifier is associated with the failed test case to indicate the defect that causes the failure.
may be given restricted access to the database, so that they can see the status of their requirements within the organization. Customers can generate a traceability matrix from the requirement database system, which gives them confidence about test coverage [7]. A traceability matrix allows one to find a two-way mapping between requirements and test cases as follows [8]:
- From a requirement to a functional specification to specific tests which exercise the requirements
- From each test case back to the requirement and functional specifications
- A traceability matrix finds two applications: (i) identify and track the functional coverage of a test and (ii) identify which test cases must be exercised or updated when a system evolves [9]. It is difficult to determine the extent of coverage achieved by a test suite without a traceability matrix. The test suite can contain a sizable number of tests for the features of a system, but without the cross-referencing provided by a traceability matrix it is difficult to discern whether a particular requirement has been adequately covered. The following definition by Gotel and
Finkelstein [10] sums up the general view of requirements traceability (p. 97):
- The requirements traceability is the ability to describe and follow the life of a require- ment, in both forward and backward direction, i.e., from its origins, through its devel- opment and specification, to its subsequent deployment and use, and through periods of ongoing refinement and iteration in any of these phases.

<!-- p.358 -->
- SYSTEM TEST DESIGN
- A new requirement is put in the submit state to make it available to

**Submit State** others. The owner of this state is the submitter. A new requirement may come from different sources: customer, marketing manager, and program manager. A program manager oversees a software release starting from its inception to its completion and is responsible for delivering it to the customer. A software release is the release of a software image providing new features. For example, one can release an OS to customers every eight months by adding new features and using an appropriate numbering scheme, such as OS release 2.0, OS release 2.1, and so on. Usually, the requirements are generated from the customers and marketing managers.
- A defect filed by a test engineer may become a requirement in a future release because it may become apparent that the reported defect is not really a true defect and should be treated as an enhancement request. In case of a dispute between the test engineers and the developers, the program manager may make a final decision in consultation with relevant people. The program manager can submit a new requirement based on the issue raised in the defect if he or she decides that the disputed defect is, in fact, an enhancement request. The following fields of the schema given in Table 11.2 are filled out when a requirement is submitted:
- requirement_id: A unique identifier associated with the requirement. priority: A priority level of the requirement—high or normal.
title: A title for the requirement.
submitter: The submitter's name.
description: A short description of the requirement.
note: Some notes on this requirement, if there are any.
product: Name of the product in which the requirement is desired.
customer: Name of the customer who requested this requirement.
- The priority level is an indication of the order in which requirements need to be implemented. Requirements prioritization [11] is an important aspect in a market-driven requirements engineering process [12, 13]. All the high-priority requirements should be considered for implementation before the normal priority requirements. The submitter can assign a priority level to a requirement that defines the requirement's level of importance. The marketing manager can move the state from submit to open by assigning the ownership to himself.
- In this state, the marketing manager is in charge of the requirement

**Open State** and coordinates the following activities.
- Reviews the requirement to find duplicate entries. The marketing manager can move the duplicate requirement from the open state to the decline state with an explanation and a pointer to the existing requirement. Also, he or she may ensure that there are no ambiguities in the requirement and, if there is any ambiguity, consult with the submitter and update the description and the note fields of the requirement.
- Reevaluates the priority of the requirement assigned by the submitter and either accepts it or modifies it.

<!-- p.359 -->
- 11.2 REQUIREMENT IDENTIFICATION
- Determines the severity of the requirement. There are two levels of sever- ity defined for each requirement: normal and critical. The severity option provides a tag for the upper management, such as the director of software engineer, in order to review the requirement. If the severity level is critical, then it is a flag to the director to complete the review as soon as possi- ble. Assignment of a severity level is made independent of the priority level.
- Suggests a preferred software release for the requirement.
- Attaches a marketing justification to the requirement.
- Moves the requirement from the open state to the review state by assigning the ownership to the director of software engineering.
- The marketing manager may decline a requirement in the open state and terminate the development process, thereby moving the requirement to the decline state with a proper explanation.
The following fields may be updated by the marketing manager, who is the owner of the requirement in the open state:
- priority: Reevaluate the priority—high or normal—of this requirement. severity: Assign a severity level—normal or critical—to the requirement.
decline_note: Give an explanation of the requirement if declined.
software_release: Suggest a preferred software release for the requirement.
marketing_justification: Provide a marketing justification for the require- ment.
description: Describe the requirement, if there is any ambiguity.
note: Make any useful comments, if there is a need.
- The director of software engineering is the owner of the require-

**Review State** ment in the review state. A requirement stays in the review state until it passes through the engineering process as explained in the following. The software engineering director reviews the requirement to understand it and estimate the time required to implement this. The director thus prepares a preliminary version of the functional specification for this requirement. This scheme provides a framework to map the requirement to the functional specification which is to be implemented. The director of software engineering can move the requirement from the review state to the assign state by changing the ownership to the marketing manager. Moreover, the director may decline this requirement if it is not possible to implement. The following fields may be updated by the director:
- eng_comment: Comments generated during the review are noted in this field.
- The comments are useful in developing a functional specification, gener- ating code, or performing unit-level testing.
time_to_implement: This field holds the estimated time in person-weeks to implement the requirement.

<!-- p.360 -->
- SYSTEM TEST DESIGN attachment: An analysis document, if there is any, including figures and descriptions that are likely to be useful in the future development of func- tional specifications.
functional_spec_title: The name of the functional specification that will be written for this requirement.
functional_spec_name: The functional specification filename.
functional_spec_version: The latest version number of the functional speci- fication.
eng_assigned: Name of the engineer assigned by the director to review the requirement.
- The marketing manager is the owner of the requirement in the

**Assign State** assign state. A marketing manager assigns the requirement to a particular software release and moves the requirement to the commit state by changing the ownership to the program manager, who owns that particular software release. The marketing manager may decline the requirement and terminate the development process, thereby moving the requirement to the decline state. The following fields are updated by the marketing manager: decline_note and software_release. The former holds an explanation for declining, if it is moved to the decline state. On the other hand, if the requirement is moved to the commit state, the marketing manager updates the latter field to specify the software release in which the requirement will be available.
- The program manager is the owner of the requirement in the

**Commit State** commit state. The requirement stays in this state until it is committed to a software release. The program manager reviews all the requirements that are suggested to be in a particular release which is owned by him. The program manger may reassign a particular requirement to a different software release by consulting with the marketing manager, the software engineering director, and the customer. The requirement may be moved to the implement state by the program manager after it is committed to a particular software release. All the functional specifications should be frozen after a requirement is committed, that is, exited from the commit state.
It is important to stabilize and freeze the functional specification for test design and development. The test engineers must complete the review of the requirement and the relevant functional specification from a testability point of view. Next, the test engineers can start designing and writing test cases for this requirement, as discussed in Section 11.6. The only field to be updated by the program manager, who is the owner of the requirement in the commit state, is committed_release.
The field holds the release number for this requirement.
- The director of software engineering is the owner of the

**Implement State** requirement in the implement state. This state implies that the software engineering group is currently coding and unit testing the requirement. The director of software engineering may move the requirement from the implement state to the verification

<!-- p.361 -->
- 11.2 REQUIREMENT IDENTIFICATION
TABLE 11.3
- Engineering Change Document Information
EC number
- A unique number
Requirement(s) affected
- Requirement ID(s) and titles
Problem/issue description
- Brief description of issue
Description of change required
- Description of changes needed to original requirement description
Secondary technical impact
- Description of impact EC will have on system
Customer impacts
- Description of impact EC will have on end customer
Change recommended by
- Name of the engineer(s)
Change approved by
- Name of the approver(s)
state after the implementation is complete and the software is released for system testing, The director can assign an EC number and explain that the requirement is not doable in its current definition. The EC document is attached to the requirement definition. An outline of an EC document is given in Table 11.3. The director can also decline the requirement, if it is technically not possible to implement it, and move the requirement to the decline state. The following fields may be updated by the director, since he or she is the owner of a requirement in the implement state:
- decline_note: An explanation of the reasons the requirement is declined if it is moved to the decline state.
ec_number: The EC document number.
attachment: The EC document.
- The test manager is the owner of the requirement in the veri-

**Verification State** fication state. The test manager verifies the requirement and identifies one or more methods for assigning a test verdict: (i) testing, (ii) inspection, (iii) analysis, and (iv) demonstration. If testing is a method for verifying a requirement, then the test case identifiers and their results are provided. This information is extracted from the test factory discussed in Section 11.6. Inspection means review of the code. Analysis means mathematical and/or statistical analysis. Demonstration means observing the system in a live operation. A verdict is assigned to the requirement by providing the degree of compliance information: full compliance, partial compliance, or noncompliance. A testing note is included if a method other than testing is used for verification. The notes may contain an explanation of the analysis, inspection, or demonstration given to the customer.
- The requirement may get an EC number from the test manager as a testing note. The EC document specifies any deficiency in the implementation of the requirement. A deviation or an error discovered at this stage can rarely be corrected.
It is often necessary to negotiate with the customer through an EC document to the requirement. The program manager coordinates this negotiation activity with the customer. The test manager may decline the implementation with an EC number, explaining that the implementation is not conforming to the requirement, and

<!-- p.362 -->
- SYSTEM TEST DESIGN move to the decline state. The test manager may move the requirement to the closed state after it has been verified and the value of the verification_status field set to
"passed." The following fields are updated by the test manager since he or she is the owner of the requirement at the verification state:
- decline_note: The reasons to decline this requirement. ec_number: An EC document number.
attachment: The EC document.
verification_method: Can take one of the four values from the set {Testing,
- Analysis, Demonstration, Inspection}. verification_status: Can take one of the three values from the set {Passed,
- Failed, Incomplete}, indicating the final verification status of the require- ment.
compliance: Can take one of the three values from the set {compliance, partial compliance, noncompliance}, which indicate the extent to which the software image complies with the requirements.
tc_id: The test case identifiers that cover this requirement.
tc_results: The test case results for the above tests. It can take on one of the five values from the set {Untested, Passed, Failed, Blocked, Invalid}. These values are extracted from the test factory database, which is discussed in
- Section 11.7. defect_id: A defect identifier. If the tc_results field takes the value "failed,"
then the defect identifier is associated with the failed test case to indicate the defect that causes the failure. This value is extracted from test factory database.
testing_note: May hold an explanation of the analysis, inspection, or demon- stration given to the end customer by the test engineer.
- The requirement is moved to the closed state from the verification

**Closed State** state by the test manager after it is verified.
- In this state, the marketing department is the owner of the

**Decline State** requirement. A requirement comes to this state because of some of the following reasons:
- The marketing department rejected the requirement.
- It is technically not possible to implement this requirement and, possibly, there is an associated EC number.
- The test manager declines the implementation with an EC number.
- The marketing group may move the requirement to the submit state after reviewing it with the customer. The marketing manager may reduce the scope of the requirement after discussing it with the customer based on the EC information and resubmit the requirement by moving it to the submit state.

<!-- p.363 -->
- 11.3 CHARACTERISTICS OF TESTABLE REQUIREMENTS

#### CHARACTERISTICS OF TESTABLE REQUIREMENTS
System-level tests are designed based on the requirements to be verified. A test engineer analyzes the requirement, the relevant functional specifications, and the standards to determine the testability of the requirement. The above task is performed in the commit state. Testability analysis means assessing the static behavioral characteristics of the requirement to reveal test objectives. One way to determine the requirement description is testable is as follows:
- Take the following requirement description: The system must perform X.
- Then encapsulate the requirement description to create a test objective:
- Verify that the system performs X correctly.
- Review this test objective by asking the question: Is it workable? In other words, find out if it is possible to execute it assuming that the system and the test environment are available.
- If the answer to the above question is yes, then the requirement description is clear and detailed for testing purpose. Otherwise, more work needs to be done to revise or supplement the requirement description.
- As an example, let us consider the following requirement: The software image must be easy to upgrade/downgrade as the network grows. This requirement is too broad and vague to determine the objective of a test case. In other words, it is a poorly crafted requirement. One can restate the previous requirement as: The software image must be easy to upgrade/downgrade for 100 network elements.
Then one can easily create a test objective: Verify that the software image can be upgraded/downgraded for 100 network elements. It takes time, clear thinking, and courage to change things.
- In addition to the testability of the requirements, the following items must be analyzed by the system test engineers during the review:
- Safety: Have the safety-critical requirements [14] been identified? The safety-critical requirements specify what the system shall not do, including means for eliminating and controlling hazards and for limiting any damage in the case that a mishap occurs.
- Security: Have the security requirements [15], such as confidentiality, integrity, and availability, been identified?
- Completeness: Have all the essential items been completed? Have all pos- sible situations been addressed by the requirements? Have all the irrelevant items been omitted?
- Correctness: Are the requirements understandable and have they been stated without error? Are there any incorrect items?
- Consistency: Are there any conflicting requirements?
- Clarity: Are the requirement materials and the statements in the docu- ment clear, useful, and relevant? Are the diagrams, graphs, and illustrations

<!-- p.364 -->
- SYSTEM TEST DESIGN clear? Have those been expressed using proper notation to be effective?
- Do those appear in proper places? Is the writing style clear?
- Relevance: Are the requirements pertinent to the subject? Are the require- ments unnecessarily restrictive?
- Feasibility: Are the requirements implementable?
- Verifiable: Can tests be written to demonstrate conclusively and objec- tively that the requirements have been met? Can the functionality of the system be measured in some way that will assess the degree to which the requirements are met?
- Traceable: Can each requirement be traced to the functions and data related to it so that changes in a requirements can lead to easy reevaluation?
- A functional specification provides:

**Functional Specification**
- i. A precise description of the major functions the system must fulfill the requirements, description of the implementation of the functions, and explanation of the technological risks involved ii. External interfaces with other software modules iii. Data flow such as flowcharts, transaction sequence diagrams, and FSMs describing the sequence of activities iv. Fault handling, memory utilization and performance estimates v. Any engineering limitation, that is, inferred requirements that will not be supported vi. The command line interface or element management system to provi- sion/configure the feature in order to invoke the software implementation related to this feature
- Once again, the functional specification must be reviewed from the point of view of testability. The characteristics of testable functional specifications are outlined in Table 11.4. The functional specifications are more likely to be testable if they satisfy all the items in the Table 11.4. Common problems with functional specifications include lack of clarity, ambiguity, and inconsistency. The following are the objectives that are kept in mind while reviewing a functional specification [16]:
- Achieving Requirements: It is essential that the functional specification identifies the formal requirements to be achieved. One determines, by means of review, whether requirements have been addressed by the func- tional specification.
- Correctness: Whenever possible, the specification parts should be com- pared directly to an external reference for correctness.
- Extensible: The specification is designed to easily accommodate future extensions that can be clearly envisioned at the time of review.
- Comprehensible: The specification must be easily comprehensible. By the end of the review process, if the reviewers do not understand how the system works, the specification or its documentation is likely to be flawed.

<!-- p.365 -->
- 11.3 CHARACTERISTICS OF TESTABLE REQUIREMENTS
TABLE 11.4
- Characteristics of Testable Functional Specifications
Purpose, goals, and exception are clearly stated. Address the right objectives.
Contain the requirements and standards with which this document complies.
Clearly stated operating environment. For what hardware, OS, and software release the feature is targeted. Minimum hardware configuration that supports this application.
Clearly list the major functions which the system must perform.
Clearly define the success criteria which the system must fulfill to be effective.
Provide an understandable, organized, and maintainable model of the processes, and or data or objects, using a standard structured method and the principle of functional decomposition.
Use standard and clearly defined terminology (key words, glossary, syntax and semantics).
Display a heavy use of model and graphics (e.g., SDL-GR, finite-state model), not primarily
English narrative.
Document the assumptions.
The document should have a natural structure/flow and with each atomic feature labeled with an identifier for easy cross-referring to specific test cases.
Should have standard exception handling procedure, consistent error messages, and on-line help functions.
External interfaces, such as CLI, MIBs, EMS, and Web interface are defined clearly.
Clearly stated possible trade-offs between speed, time, cost, and portability.
Performance requirements are defined, usually in terms of packets per second, transactions per second, recovery time, response time, or other such metrics.
Scaling limits and resource utilization (CPU utilization, memory utilization) are stated precisely.
Documentation of unit tests.
Note: SDL-GR, Specification and Description Language Graphical Representation
- Such specifications and documentations need to be reworked to make them more comprehensible.
- Necessity: Each item in the document should be necessary.
- Sufficiency: The specification should be examined for missing or incom- plete items. All functions must be described as well as important properties of input and output data such as volume and magnitude.
- Implementable: It is desirable to have a functional specification that is implementable within the given resource constraints that are available in the target environment such as hardware, processing power, memory, and network bandwidth. One should be able to implement a specification in a short period of time without a technological breakthrough.
- Efficient: The functional specification must optimize those parts of the solution that contribute most to the performance (or lack thereof) of the system. The reviewers have the discretion of rejecting the specification on the ground of ineffectiveness in specifying efficiency requirements.
- Simplicity: In general, it is easier to achieve and verify requirements stated in the form of simple functional specifications.

<!-- p.366 -->
- SYSTEM TEST DESIGN
- Reusable Components: The specification should reuse existing compo- nents as much as possible and be modular enough that the common com- ponents can be extracted to be reused.
- Consistency with Existing Components: The general structure of the specification should be consistent with the choices made in the rest of the system. It should not require the design paradigm of a system to be changed for no compelling reason.
- Limitations: The limitations should be realistic and consistent with the requirements.

#### TEST OBJECTIVE IDENTIFICATION
The question "What do I test?" must be answered with another question: "What do I expect the system to do?" We cannot test the system comprehensively if we do not understand it. Therefore, the first step in identifying the test objective is to read, understand, and analyze the functional specification. It is essential to have a background familiarity with the subject area, the goals of the system, business processes, and system users for a successful analysis.
- Let us consider our previously revised requirement: The software image must be easy to upgrade/ downgrade for 100 network elements. The test engineer needs to ask one question: What do I need to know to develop a comprehensive set of test objectives for the above requirement? An inquisitive test engineer may also ask the following questions:
- Do we have to upgrade the software image sequentially on each of the network elements or at the same time on all the 100 elements? Or, do we proceed in a batch of 20 elements at a time?
- What is the source of the upgrade? Will the source be on an element management server?
- What does "easy" mean here? Does it refer to the length of time, say, 200 seconds, taken by the upgrade process?
- Can we have a mix of old and new software images on different network elements on the same network? In other words, is a new software image compatible with the old image?
- If we support old and new software images on different network ele- ments on the same network, then the EMS should be capable of managing two versions of a software installed on the same network. Is it possi- ble for an EMS to manage network elements running different software versions?
- To what release will the software be downgraded? Suppose the software image is upgraded to the nth release from the (n −1)th release. Now, if the software image is to be downgraded, to what release should it be downgraded—(n −1)th or (n −2)th release?

<!-- p.367 -->
- 11.5 EXAMPLE
- While a system is being upgraded, do we need to observe the CPU utiliza- tion of the network elements and the EMS server? What is the expected
- CPU utilization?
- We critically analyze requirements to extract the inferred requirements that are embedded in the requirements. An inferred requirement is one that a system is expected to support but is not explicitly stated. Inferred requirements need to be tested just like the explicitly stated requirements. As an example, let us consider the requirement that the system must be able to sort a list of items into a desired order. One obvious test objective is: Verify that the system can sort an unsorted list of items. However, there are several unstated requirements not being verified by the above test objective. Many more test objectives can be identified for the requirement:
- Verify that the system produces the sorted list of items when an already sorted list of items is given as input.
- Verify that the system produces the sorted list of items when a list of items with varying length is given as input.
- Verify that the number of output items is equal to the number of input items.
- Verify that the contents of the sorted output records are the same as the input record contents.
- Verify that the system produces an empty list of items when an empty list of items is given as input.
- Check the system behavior and the output list by giving an input list con- taining one or more empty (null) records.
- Verify that the system can sort a list containing a very large number of unsorted items.
- The test objectives are put together to form a test group or a subgroup after they have been identified. A set of (sub)groups of test cases are logically combined to form a larger group. A hierarchical structure of test groups as shown in
Figure 11.2 is called a test suite. It is necessary to identify the test groups based on test categories and refine the test groups into sets of test objectives. Individual test cases are created for each test objective within the subgroups; this is explained in the next section with an example. Test groups may be nested to an arbitrary depth.
They may be used to aid system test planning and execution, which are discussed in Chapters 13 and 13, respectively.

#### EXAMPLE
The Frame Relay Forum (FRF) defines two kinds of frame relay (FR)/asynchronous transfer mode (ATM) interworking scenarios: network interworking [17] and service interworking [18]. These two interworking functions provide a means by which two technologies, namely ATM and FR, can interoperate. Simply stated, network

<!-- p.368 -->
- SYSTEM TEST DESIGN
- Test suite
- Group 2
- Group N
- Group 1
- Test objectives
- Test objectives
Sub group 1
- Sub group M
- Sub subgroup K
- Sub subgroup 1
- Test objectives
- Test objectives
Figure 11.2
- Test suite structure.
Interworking provides a transport between two FR devices (or entities). Service interworking enables an ATM user to transparently interwork with an FR user, and neither knows that the other end uses a different technology.
- Suppose that one of the requirements is to support service interworking as described in FRF.8 [18] on a switch. The director of software engineering develops a functional specification after the requirements are approved by the marketing manager. The test group develops a test category based on the requirements and the functional specification. Since the actual functional specification is not available, we assume the following for simplicity:
- The term FrAtm refers to the software component that provides the
- FR-ATM permanent virtual connection
- (PVC) service interworking functionality.
- FrAtm supports a variety of ATM cell-based physical interfaces on the
- ATM side: OC3, E3, DS3, E1, and DS1.
- FrAtm supports a variety of frame-based physical interfaces on the FR side: V.11, V.35, DS1, E1, DS3, and E3.
- The subcomponents of FrAtm are as follows: local management interface
- (LMI) and data-link connection identifier (DLCI).
- FrAtm software components are being implemented on an FR and ATM switch. In other words, both FR and ATM functionality is available on the same switch.
- Let us briefly analyze the service interworking functionality before we develop different categories of tests. Figure 11.3 illustrates the service interworking between FR and ATM. Service interworking applies when (i) an FR service user

<!-- p.369 -->
- 11.5 EXAMPLE
- Network A
- Network B
- I
- W
- B-CPE
- F
- ATM UNI
- I
- FR
- Frame relay
- W
CPE
- ATM
- F network
- FR UNI
- B-CPE network
- I
- ATM UNI
- FR
- W
- F
CPE
- FR UNI
Upper layer
- Upper layer
- Optional protocol translation
- SSCS
- SSCS
- CPCS
- CPCS
- C
- C
- C
- C
- O
- O
- O
- O
- R
- R
- R
- R
- SAR
- SAR
- E
- E
- E
- E
- ATM
- ATM
- ATM
- ATM
PHY
- PHY
- PHY
- PHY
- PHY
- PHY
- PHY
- PHY
Figure 11.3
- Service interworking between FR and ATM services.
interworks with an ATM service user, (ii) the ATM service user performs no frame relaying specific functions, and (iii) the frame relaying service user performs no
ATM service-specific functions. Broadband-customer premise equipment (B-CPE)
has no knowledge that a distant device is attached to an FR network. As shown in Figure 11.3, an FR user sends traffic on a PVC through the FR network to an interworking function (IWF), which then maps it to an ATM PVC. The FR
PVC address–ATM PVC address mapping and other options are configured by the network management system associated with the IWF. Again, the IWF can be extended to the networks as shown, but it is more likely to be integrated into the
ATM network switch or FR switch. Note that there is always one ATM PVC per
FR PVC in the case of service internetworking. The IWF can be explained using a protocol stack model described in Figure 11.3. This protocol stack uses a "null"
service-specific convergence sublayer (SSCS) for describing the IWF. This SSCS provides interfaces using standard primitives to Q.922 DL core on one side and to
AAL5 (ATM adaptation layer) CPCS (common part convergence sublayer) on the other side within the IWF. Figure 11.4 shows the transformation of FR to ATM cells.
- Frame Formatting and Delimiting
- FR to ATM: The FR frame is mapped into AAL5 PDU; the frame flags, inserted zero bits, and CRC-16 are stripped. The Q922 frame header is removed and some of the fields of the header are mapped into the ATM cell header fields.
- ATM to FR: The message delineation provided by AAL5 is used to iden- tify frame boundaries; insert zero bits, CRC-16, and flags. Protocol fields and functions of the ATM AAL5 PDU are translated into the protocol fields and function of the FR frame.

<!-- p.370 -->
- SYSTEM TEST DESIGN
- DLCI — Data link connection identifier, 12 bits
- EA
- C/R — Command/response, 1 bit
- C/R
- DLCI
- EA — Address extension, 1 bit
- FECN — Forward explicit congestion notification, 1 bit
- FE
- BE
- EA
- DLCI
- DE
- BECN — Backward explicit congestion notification, 1 bit
- CN
- CN
- DE — Discard eligibility, 1 bit
- 0.922 header
- Data
- CRC-16
- 2 × 8
- (1-n) × 8
- 2 × 8
- CPCS PDU
- PAD
- CPCS-UU
- CPI
- Length
- CRC-32
- 2 × 8
- (0−47) × 8
- 1 × 8
- 1 × 8
- 1 × 8
- 4 × 8
- SAR SDU
- SAR SDU
- SAR SDU
- SAR SDU
- 48 × 8
- 48 × 8
- 48 × 8
- 48 × 8
- ATM header
- SAR SDU
- 5 × 8
- 48 × 8
- GFC — Generic flow control, 4 bits
- VPI — Virtual path identifier, 8 bits
- VPI
- GFC
- VCI — Virtual circuit identifier, 3 bits
- For user information cells :
- PTI <2> is set to 0
- VPI
- VPI
- PTI <1> is EFCI
- PTI <0> is user–to–user indication
- CLP — Cell loss priority, 1 bit
- VCI
- 1 = congestion experienced
- 0 = no congestion
- HEC — Header error control, 8 bits
- PTI
- CLP
- VCI
- HEC
Figure 11.4
- Transformation of FR to ATM cell.
- Discard Eligibility and Cell Loss Priority Mapping
- FR to ATM: Mode 1 or mode 2 may be selected per PVC at subscription time; the default is mode 1 operation:
- Mode 1: The discard eligibility (DE) field in the Q.922 core frame shall be mapped to the ATM CLP field of every cell generated by the segmentation process of the AAL5 PDU containing the information of that frame.
- Mode 2: The ATM CLP of every cell generated by the segmentation process of the AAL5 PDU containing the information of that frame shall be set to a constant value (either 0 or 1) configured at the service subscription time.

<!-- p.371 -->
- 11.5 EXAMPLE
- ATM to FR: Mode 1 or 2 may be selected per PVC at subscription time; the default is mode 1 operation:
- Mode 1: If one or more cells of a frame have their CLP fields set, the
- IWF shall set the DE field of the Q.922 core frame.
- Mode 2: The DE field of the Q.922 core frame shall be set to a constant value (either 0 or 1) configured at service subscription time.
- Forward Congestion Indication Mapping
- FR to ATM: Mode 1 or 2 may be selected per PVC at subscription time; the default is mode 1 operation:
- Mode 1: The FECN (Forward Explicit Congestion Notification) field in the Q.922 core frame shall be mapped to the ATM EFCI (Explicit
- Forward Congestion Indication) field of every cell generated by the segmentation process of the AAL5 PDU containing the information of that frame.
- Mode 2: The FECN field in the Q.922 core frame shall not be mapped to the ATM EFCI field of cells generated by the segmentation process of the AAL5 PDU containing the information of that frame. The
- EFCI field is always set to "congestion not experienced."
- ATM to FR: If the EFCI field in the last cell of a segmented frame received is set to "congestion experienced," the IWF will set the FECN core frame to "congestion experienced."
- Backward Congestion Indication Mapping
- FR to ATM: BECN (Backward Explicit Congestion Notification) is ignored.
- ATM to FR: BECN of the Q.922 core frame is set to 0.
- Command/Response Field Mapping
- FR to ATM: The C/R bit of the Q.922 core frame is mapped to the least significant bit in the common part convergence sublayer user-to-user (CPC-
- S_UU) field of the CPCS PDU.
- ATM to FR: The least significant bit in the CPCS_UU field of the CPCS
- PDU is mapped to the C/R bit of the Q.922 core frame.
- There is a one-to-one mapping between the Q.922
- DLCI Field Mapping
DLCI and the VPI/VCI (Virtual Path Identifier/Virtual Circuit Identifier) field in the
ATM cells. The mapping is defined when the PVC is established. The association may be arbitrary or systematic.
- Frame relay quality-of-service (QoS) parameters
- Traffic
- Management (CIR, Bc, Be) will be mapped to ATM QoS parameters (PCR, SCR, MBS) using method 1, one-to-one mapping of the ATM Forum B-ICI (BISDN-Inter Carrier
Interface) specification, which is given in Table 11.5. The value of the frame size variable used in the calculations is configurable per PVC. Also configurable per
PVC will be CDVT.

<!-- p.372 -->
- SYSTEM TEST DESIGN
TABLE 11.5
- Mapping of FR QoS Parameters to ATM QoS Parameters
PCR0+1 = AR/8 × [OHA(n)]
SCR0 = CIR/8 × [OHB(n)]
MBS0 = [Bc/8 × (1/(1 −CIR/AR)) + 1] × [OHB(n)]
SCR1 = EIR/8 × [OHB(n)]
MBS1 = [Be/8 × (1/(1 −EIR/AR)) + 1] × [OHB(n)]
CDVT = 1/PCR0+1 where n - number of user information octets in frame
AR - access line rate
CIR - committed information rate, Bc/T (bits/s)
EIR - excess information rate, Be/T (bits/s), CIR + EIR < AR
Bc - committed burst size (bits)
Be - excess burst size (bits)
T - measurement interval
PCR - peak cell rate (cells/s)
SCR - sustained cell rate (cells/s)
MBS - maximum burst size (number of cells)
CDVT - cell delay variation tolerance
|X| - smallest integer greater than or equal to X
OHA(n) = |(n + h1 + h2)/48|/(n + h1 + h2), overhead factor for access rate (cells/byte)
h1 = FR header size (octets), 2-, 3:, or 4-octet headers h2 = FR HDLC overhead size of CRC-16 and flags (4 octets)
OHB(n) = |(n + h1 + h2)/48|/n, overhead factor for committed/excess rate (cells/byte) and subscript 0 + 1, 0, or 1 applied to PCR, SCR, or MBS implies the parameter values for
CLP = 0 + 1 cell stream, CLP = 0 cell stream, and CLP = 1 cell stream, respectively
Note: This method characterizes FR traffic using three generic cell rate algorithms (GCRAs) described in Appendix B of the ATM Forum UNI specification, 1993. Frames are with n user interface bytes.
- PVC Mapping
- FR to ATM: When the IWF is notified that an FR PVC changes state from active to inactive, it will begin sending AIS (Alarm Indication Signal) F5
- OAM (Operation, Administration, and Management) cells on the corre- sponding ATM PVC. An AIS F5 OAM cell is sent once per second until the state of the PVC changes from inactive to active.
- ATM to FR: When the IWF is notified that an ATM PVC changes state from active to inactive, it will set the FR PVC status bit to inactive. Note:
- An ATM PVC is considered inactive if (i) AIS or RDI (Remote Defect
- Indication) OAM cells are received or (ii) the ILMI (Interim Local Man- agement Interface) MIB variable atmVccOperStatus is either localDown or end2endDown or (iii) the ATM interface is down. ATM responds to received AIS cells by sending RDI cells.
- The network provider can con-
- Upper Layer User Protocol Encapsulation figure one of the following two modes of operation for each pair of interoperable
FR and ATM PVCs regarding upper protocol encapsulations:

<!-- p.373 -->
- 11.5 EXAMPLE
- Mode 1—transparent mode: The upper layer encapsulation methods will not be mapped between ATM and FR standards.
- Mode 2—translation mode: Encapsulation methods for carrying multiple upper layer user protocols (e.g., LAN to LAN) over FR PVC and an ATM
- PVC conform to the standard RFC 1490 [19] and RFC 1483 [20], respec- tively. The IWF shall perform mapping between the two encapsulations due to the incompatibilities of the two methods. This mode supports the interworking of the internetworking (routed and/or bridged) protocol.
- Fragmentation and Reassembly
- FR to ATM: When fragmented packets are received on an FR PVC by the IWF, reassembly should be performed while forwarding the assembled frame to the ATM PVC.
- ATM to FR: Fragmentation should be performed on the received CPCS
- PDU before forwarding them to the FR PVC if the CPCS PDU is greater than the maximum frame size supported on the FR PVC.
- The FR–ATM PVC

**FR–ATM PVC Service Interworking Test Category** service interworking requirement is divided into six main categories: (i) functionality, (ii) robustness, (iii) performance, (iv) stress, (v) load and stability, and (vi)
regression. The complete structure of the test categories is given in Figure 11.5.
- Functionality tests are designed to verify the FrAtm
- Functionality Tests software as thoroughly as possible over all the requirements specified in the FRF.8 document. This category has been further subdivided into six different functional subgroups. For each identified functional subgroup, test objectives are formed that adequately exercise the function. Within each subgroup test objectives are designed to cover the valid values. The following major functionalities of the FrAtm feature must be tested adequately: (1) configuration and monitoring tests, (2) traffic management tests, (3) congestion tests, (4) service interworking function (SIWF)
translation mode mapping tests, (5) alarm tests, and (6) interface tests:
- 1. Configuration and Monitoring Tests: Tests are designed to verify all the configurable attributes of the FrAtm component using the CLI command.
- These configurable attributes are implementation dependent and should be defined in the functional specification. Configuration tests configure the FrAtm using CLI. Monitoring tests verify the ability to use the CLI to determine the status and functioning of FrAtm. Statistics counters are validated for accuracy by using known amounts of traffic.
- 2. Traffic Management Tests: Tests are designed to verify mapping between
- ATM traffic parameters PCR0+1, SCR0+1, and MBS and FR rate enforce- ment parameters CIR, Bc, and Be. Mapping between these parameters is subject to engineering consideration and is largely dependent on the balance between acceptable loss probabilities and network costs.

<!-- p.374 -->
- SYSTEM TEST DESIGN
- Configuration and monitoring tests
- Traffic management tests
- Congestion tests
- SIWF translation
- Functionality tests mode mapping tests
- Robustness tests
- Alarm tests
- Performance tests
- Interface tests
FR–ATM test suite
- Stress tests
- Load and stability tests
- Regression tests
Figure 11.5
- FrAtm test suite structure.
- 3. Congestion Tests: Various tests are designed to verify the extent of the
- FrAtm congestion control mechanism. The test objectives of each test are as follows:
- Verify that the long-term maximum rate for the committed burst is CIR.
- Verify that the long-term maximum rate for the excess burst is EIR.
- Verify that DE = 0 and DE = 1 frames are counted toward the com- mitted burst and excess burst, respectively.
- Verify that FrAtm sets the BECN bit on the FrAtm to signal local congestion to the FR user.
- 4. Service Interworking Function Translation Mode Mapping Tests: Tests are designed to verify the SIWF translation mode mapping from FR to ATM and vice versa with the following objectives:
- Verify that for frames from FR to ATM the IWF replaces the RFC 1490 encapsulation with the RFC 1483 encapsulation header.
- Verify that for frames from ATM to FR the IWF replaces the RFC 1483 encapsulation with the RFC 1490 encapsulation header.
- In the FR-to-ATM direction, verify that the FECN bit on a given frame maps directly into the EFCI bit of every cell that constitutes a frame if the EFCI attribute is configured as "preserve"; otherwise, the EFCI bit of every cell generated is set to zero.

<!-- p.375 -->
- 11.5 EXAMPLE
- In the ATM-to-FR direction, verify that the EFCI bit of the last cell constituting a given frame is mapped directly into the FECN bit of that frame.
- In the FR-to-ATM direction, verify that the DE bit of a given frame maps directly into the CLP bit of every cell that constitutes that frame if so configured.
- In the ATM-to-FR direction, verify that the CLP-to-DE mapping can be configured with values "preserve," "always 0," and "always 1."
- In the FR-to-ATM direction, verify that the command/response (C/R) bit of the FR frame is mapped directly to the least significant bit of UU data in the CPCS of AAL5 encapsulation.
- In the ATM-to-FR direction, verify that the least significant bit of the UU data in the CPCS is mapped directly to the C/R bit of the constituting
- FR frame.
- In the FR-to-ATM direction, verify that the IWF will send AIS F5 OAM cells on the ATM PVC when the FR PVC changes state from active to inactive. Also, verify that the OAM cells are sent once per second until the state of the PVC changes from inactive to active.
- In the ATM-to-FR direction, verify that the IWF will set the FR PVC status bit to inactive when the ATM PVC changes state from active to inactive. Verify that RDI cells are sent corresponding to the received
- AIS cells.
- In the FR-to-ATM direction, verify that the IWF reassembles the frag- mented packets received on a FR PVC and forwards it to the ATM
- PVC.
- In the ATM-to-FR direction, verify that the fragmentation ID is per- formed by the IWF on the received CPCS PDU before forwarding them to the FR PVC. Ensure that the CPCS PDU size is greater than the maximum frame size supported on the FR PVC.
- 5. Alarm Tests: Tests are designed to make sure that various alarms are generated for the FR–ATM service. The test objectives of each test are as follows:
- Verify that FrAtm generates appropriate alarms per PVC for individual
- DLCI.
- Verify that FrAtm generates state change notification (SCN) alarms when the operational state changes. The state change can occur when the link comes up or goes down. The state change can also occur by locking and unlocking FrAtm.
- Verify that FrAtm generates alarms to indicate the receipt of unexpected messages.
- Verify that alarms are generated to indicate the failure to allocate storage to create the service or to create subcomponents such as DLCIs.

<!-- p.376 -->
- SYSTEM TEST DESIGN
- 6. Interface Tests: Verify that FrAtm supports V.11, V35, DS1, E1, DS3, and
- E3 on the FR side and OC3, E3, and DS3 interfaces on the ATM side.
- One verifies the robustness of the FrAtm implementations
- Robustness Tests to error situations:
- FrAtm Tests: Verify that (i) the FrAtm software component can handle con- tinuous lock/unlock without any crash, (ii) the DLCI software component can handle multiple lock/unlock commands generated at high rate, and
- (iii) the DLCI software component can handle lock/unlock while traffic is going through the switch without any crash.
- Boundary Value Tests: Verify that FrAtm handles boundary values and values below and values above the valid boundary for a subset of configurable attributes. For example, if the maximum number of DLCI configurable is
- 1024, then try to configure 1025 DLCI subcomponents and verify that the
- 1025th DLCI subcomponent is not created.
- Tests are designed to measure data delay and throughput
- Performance Tests across different interfaces on both the FR and the ATM sides. Tests are conducted to measure the delay and throughput over a full range of ATM interface cards and
FR interface cards for frame sizes 64, 128, 256, 512, 1024, 2048, and 4096 bytes.
- Tests are designed to observe and capture the behavior of the
- Stress Tests
FR–ATM services under various types of load profiles. The test objectives of each test are as follows:
- Verify that FrAtm works without any hiccups when it is stressed for 48 hours or more while lock/unlock activities and data transfer activity are going on.
- Verify that FrAtm works without any hiccups when the maximum number of DLCIs on the FR side using one FR card and the maximum number of
- ATM VCCs (Virtual Channel Connection) are configured.
- Tests are designed to simulate a real customer
- Load and Stability Tests configuration by sending real data traffic. For these tests, setting up the customer environment in the laboratory is challenging and expensive. An example of this test is to verify that a user file can be transferred correctly from an FR network to an ATM network by using the FR–ATM PVC service interworking feature.
- New test cases are not designed; rather, tests are selected
- Regression Tests from the groups explained before. In our opinion, a subset of test cases from each subgroup may be selected as regression tests. In addition, test cases from FR and ATM must be selected and executed to ensure that the previously supported functionality works with the new software component FrAtm.

<!-- p.377 -->
- 11.6 MODELING A TEST DESIGN PROCESS
- Deprecated
- Deleted
Create
- Draft
- Review
- Released
- Update
Figure 11.6
- State transition diagram of a test case.

#### MODELING A TEST DESIGN PROCESS
Test objectives are identified from a requirement specification, and one test case is created for each test objective. Each test case is designed as a combination of modular components called test steps. Test cases are clearly specified so that testers can quickly understand, borrow, and reuse the test cases.
- Figure 11.6 illustrates the life-cycle model of a test case in the form of a state transition diagram. The state transition model shows the different phases, or states, in the life cycle of a test case from its inception to its completion through the following states: create, draft, review, deleted, released, update, and deprecated.
Certain actions are taken by the "owner" of the state, and the test case moves to a next state after the actions are completed. In the following, the states are explained one by one. One can easily implement a database of test cases using the test case schema shown in Table 11.6. We refer to such a database of test cases as a test factory.
- A test case is put in this initial state by its creator, called the
- Create State owner or creator, who initiates the design of the test case. The creator initializes the following mandatory fields associated with the test case: requirement_ids, tc_id, tc_title, originator_group, creator, and test_category. The test case is expected to verify the requirements referred to in the requirement_ids field. The originator_group is the group who found a need for the test. The creator may assign the test case to a specific test engineer, including himself, by filling out the eng_assigned field, and move the test case from the create to the draft state.
- The owner of this state is the test group, that is, the system
- Draft State test team. In this state, the assigned test engineer enters the following information:
tc_author, objective, setup, test_steps, cleanup, pf_criteria, candidate_for_automation, automation_priority. After completion of all the mandatory fields, the test engineer may reassign the test case to the creator to go through the test case. The

<!-- p.378 -->
- SYSTEM TEST DESIGN
TABLE 11.6
- Test Case Schema Summary
Field
- Description tc_id
- Test case identifier assigned by test author (80 characters)
tc_title
- Title of test case (120 characters)
creator
- Name of person who created test case status
- Current state of the record: create, draft, review, released, update, deleted, and deprecated owner
- Current owner of test case eng_assigned
- Test engineer assigned to write test procedure objective
- Objective of test case (multiline string)
tc_author
- Name of test case author (user name)
originator_group
- Group that originates test (performance testing group, functional testing group, scaling testing group, etc.)
test_category
- Test category name (performance, stress, interoperability, functionality, etc.)
setup
- List of steps to perform prior to test test_steps
- List of test steps cleanup
- List of posttest activities pf_criteria
- List of pass/fail criteria requirement_ids
- List of references to requirements ID from requirement database candidate_for_automation
- If test can be/should be automated automation_priority
- Automation priority.
review_action
- Action items from review meeting minutes approver_names
- List of approver names test case stays in this state until it is walked through by the creator. After that, the creator may move the state from the draft state to the review state by entering all the approvers' names in the approver_names field.
- The owner of the review state is the creator of
- Review and Deleted States the test case. The owner invites test engineers and developers to review and validate the test case. They ensure that the test case is executable, and the pass–fail criteria are clearly specified. Action items are created for the test case if any field needs a modification. Action items from a review meeting are entered in the review_actions field, and the action items are executed by the owner to effect changes to the test case. The test case moves to the released state after all the reviewers approve the changes. If the reviewers decide that this is not a valid test case or it is not executable, then the test case is moved to the deleted state. A review action item must tell to delete this test case for a test case to be deleted.
- A test case in the released state is ready
- Released and Update States for execution, and it becomes a part of a test suite. On the other hand, a test case in the update state implies that it is in the process of being modified to

<!-- p.379 -->
- 11.7 MODELING TEST RESULTS enhance its reusability, being fine tuned with respect to its pass–fail criteria, and/or having the detailed test procedure fixed. For example, a reusable test case should be parameterized rather than hard coded with data values. Moreover, a test case should be updated to adapt it to changes in system functionality or the environment. One can improve the repeatability of the test case so that others can quickly understand, borrow, and reuse it by moving a test case in the released–update loop a small number of times. Also, this provides the foundation and justification for the test case to be automated. A test case should be platform independent. If an update involves a small change, the test engineer may move the test case back to the released state after the fix. Otherwise, the test case is subject to a further review, which is achieved by moving it to the review state. A test case may be revised once every time it is executed.
- An obsolete test case may be moved to a deprecated
- Deprecated State state. Ideally, if it has not been executed for a year, then the test case should be reviewed for its continued existence. A test case may become obsolete over time because of the following reasons. First, the functionality of the system being tested has much changed, and due to a lack of test case maintenance, a test case becomes obsolete. Second, as an old test case is updated, some of the requirements of the original test case may no longer be fulfilled. Third, reusability of test cases tend to degrade over time as the situation changes. This is especially true of test cases which are not designed with adequate attention to possible reuse. Finally, test cases may be carried forward carelessly long after their original justifications have disappeared. Nobody may know the original justification for a particular test case, so it continues to be used.

#### MODELING TEST RESULTS
A test suite schema can be used by a test manager to design a test suite after a test factory is created. A test suite schema, as shown in Table 11.7, is used to group test cases for testing a particular release. The schema requires a test suite ID, a title, an objective, and a list of test cases to be managed by the test suite. One also identifies the individual test cases to be executed (test cycles 1, 2, 3 and/or regression) and the requirements that the test cases satisfy. The idea here is to gather a selected number of released test cases and repackage them to form a test suite for a new project.
- Test engineers concurrently execute test cases from a selected test suite on different test beds. The results of executing those test cases are recorded in the test factory database for gathering and analyzing test metrics. In a large, complex system with many defects, there are several possibilities of the result of a test execution, not merely passed or failed. Therefore, we model the results of test execution by using a state transition diagram as shown in Figure 11.7, and the corresponding schema is given in Table 11.8. Figure 11.7 illustrates a state diagram of a test case result starting from the untested state to four different states: passed, failed, blocked, and invalid.

<!-- p.380 -->
- SYSTEM TEST DESIGN
TABLE 11.7
- Test Suite Schema Summary
Field
- Description test_suite_id
- Unique identifier assigned by originator test_suite_title
- Test suite title, one-line title for test suite test_suite_objective
- Objective of test suite, short description.
tests
- Reference list of test case identifiers test_id
- Test case ID, selected test_title
- Test case title, read only, filled in when test case is created test_category
- Category name (performance, stress, interoperability, functionality, etc.)
tester
- Engineer responsible for testing sw_dev
- Software developer responsible for this test case who will assists test engineer in execution of test case priority
- Priority of test case requirement_ids
- Requirement identifier, read only, filled in when test case is created cycle 1–3
- Check box to indicate test is cycle 1, 2, or 3 test case regression
- Check box to indicate test is regression test case
TABLE 11.8
- Test Result Schema Summary
Field
- Description tc_id
- Reference to test case identifier record test_title
- Test case title, read only, filled in when result is created test_category
- Test category name (performance, stress, interoperability, functionality, etc.)
status
- State of test case result: passed, failed, blocked, invalid or untested; initially status of test case is "untested"
run date
- Date test case was run time
- Time spent in executing test case tester
- Name of person who ran test release
- Software release (03.00.00)
build
- Software integration number (1–100).
defect_ids
- List of defects which cause test to fail; value can come from bug tracking database test_suite
- Test suite this results pertains to
- The execution status of a test case is put in its initial state of untested after designing or selecting a test case. If the test case is not valid for the current software release, the test case result is moved to the invalid state. In the untested state, the test suite identifier is noted in a field called test_suite_id. The state of the test result, after execution of a test case is started, may change to one of the following states:

<!-- p.381 -->
- 11.8 TEST DESIGN PREPAREDNESS METRICS
- Passed
Untested
- Failed
- Blocked
- Figure 11.7
- State transition diagram of test
- Invalid case result.
passed, failed, invalid, or blocked. A test engineer may move the test case result to the passed state from the untested state if the test case execution is complete and satisfies the pass criteria.
- If the test execution is complete and satisfied the fail criteria, a test engineer moves the test result to the failed state from the untested state and associates the defect with the test case by initializing the defect_ids field. The test case must be reexecuted when a new build containing a fix for the defect is received. If the reexecution is complete and satisfies the pass criteria, the test result is moved to the passed state.
- The test case result is moved to a blocked state if it is not possible to completely execute it. If known, the defect number that blocks the execution of the test case is recorded in the defect_ids field. The test case may be reexecuted when a new build addressing a blocked test case is received. If the execution is complete and satisfies the pass criteria, the test result is moved to the passed state. On the other hand, if it satisfies the fail criteria, the test result is moved to the failed state.
If the execution is unsuccessful due to a new blocking defect, the test result remains in the blocked state and the new defect that blocked the test case is listed in the defect_ids field.

#### TEST DESIGN PREPAREDNESS METRICS
Management may be interested to know the progress, coverage, and productivity aspects of the test case preparation work being done by a team of test engineers.
Such information lets them (i) know if a test project is progressing according to schedule and if more resources are required and (ii) plan their next project more accurately. The following metrics can be used to represent the level of preparedness of test design.

<!-- p.382 -->
- SYSTEM TEST DESIGN
- A test case can go through a
- Preparation Status of Test Cases (PST):
number of phases, or states, such as draft and review, before it is released as a valid and useful test case. Thus, it is useful to periodically monitor the progress of test design by counting the test cases lying in different states of design—create, draft, review, released, and deleted. It is expected that all the planned test cases that are created for a particular project eventually move to the released state before the start of test execution.
- Average Time Spent (ATS) in Test Case Design: It is useful to know the amount of time it takes for a test case to move from its initial conception, that is, create state, to when it is considered to be usable, that is, released state. This metric is useful in allocating time to the test preparation activity in a subsequent test project. Hence, it is useful in test planning.
- Number of Available Test (NAT) Cases: This is the number of test cases in the released state from existing projects. Some of these test cases are selected for regression testing in the current test project.
- Number of Planned Test (NPT) Cases: This is the number of test cases that are in a test suite and ready for execution at the start of system testing.
- This metric is useful in scheduling test execution. As testing continues, new, unplanned test cases may be required to be designed. A large number of new test cases compared to NPT suggest that initial planning was not accurate.
- Coverage of a Test Suite (CTS): This metric gives the fraction of all require- ments covered by a selected number of test cases or a complete test suite.
- The CTS is a measure of the number of test cases needed to be selected or designed to have good coverage of system requirements.

#### TEST CASE DESIGN EFFECTIVENESS
The objectives of the test case design effectiveness metric is to (i) measure the
"defect revealing ability" of the test suite and (ii) use the metric to improve the test design process. During system-level testing, defects are revealed due to the execution of planned test cases. In addition to these defects, new defects are found during testing for which no test cases had been planned. For these new defects, new test cases are designed, which are called test case escaped (TCE). Test escapes occur because of deficiencies in the test design process. This happens because the test engineers get new ideas while executing the planned test cases. A metric commonly used in the industry to measure test case design effectiveness is the test case design yield (TCDY), defined as
- NPT
- NPT + number of TCE × 100%
- TCDY =
- The TCDY is also used to measure the effectiveness of a particular testing phase. For example, the system integration manager may want to know the TCDY value for his or her system integration testing.

<!-- p.383 -->
- 11.11 LITERATURE REVIEW

#### SUMMARY
This chapter began with an introduction to six factors that are taken into consideration during the design of test cases: coverage metrics, effectiveness, productivity, validation, maintenance, and user skill. Then we discussed the reasons to consider these factors in designing system tests.
- Next, we discussed the requirement identification process. We provided a state transition model to track the individual requirements as they flow through the organization. At each state of the transition model, certain actions are taken by the owner. The requirement is moved to a new state after the actions are completed. We presented a requirement schema that can be used to generate a traceability matrix. A traceability matrix finds two applications: (i) identifying and tracking the functional coverage of a test suite and (ii) identifying which test cases must be exercised or updated when a system undergoes a change. A traceability matrix allows one to find a mapping between requirements and test cases as follows:
- From a requirement to a functional specification to specific tests which exercise them
- From each test case back to the requirements and functional specifications
- Next, we examined the characteristics of testable requirements and functional specification. We provided techniques to identify test objectives from the requirements and functional specifications. A requirement must be analyzed to extract the inferred requirements that are embedded in the requirement. An inferred requirement is anything that a system is expected to do but not explicitly stated. Finally, we showed the ways to create a hierarchical structure of test groups, called a test suite. As an example, we illustrated in detail the design of a system test suite for the FR–ATM serviceinterworking protocol.
- Next, we provided a state transition model of a test case from its inception to completion. At each state of the transition model, certain actions are taken by the owner. The test case is moved to a new state after the actions are completed.
We presented a test case schema to create a test factory that can be used to design a test suite and monitor the test case preparedness metrics.
- Finally, we provided a metric used in the industry to measure test case design effectiveness, known as the test case design yield. The objectives of the test case effectiveness metric are to (i) measure the "defect revealing ability" of the test suite and (ii) use the metric to improve the test design process.

#### LITERATURE REVIEW
A good discussion of testing requirements is presented in the article by Suzanne
Robertson, entitled "An Early Start to Testing: How to Test Requirements," which is reprinted in Appendix A of the book by E. Dustin, J. Rashka, and J. Paul (Automated
Software Testing: Introduction, Management, and Performance, Addison-Wesley,

<!-- p.384 -->
- SYSTEM TEST DESIGN
Reading, MA, 1999). The author describes a set of requirement tests that cover relevance, coherency, traceability, completeness, and other qualities that successful requirements must have.
- The requirements traceability reference models described in the article by
B. Ramesh and M. Jarke ("Towards Reference Models for Requirements Traceability," IEEE Transactions on Software Engineering, Vol.27, No.1, January 2001, pp. 58–93) is based on several empirical studies. Data collection for the work spanned a period of over three years. The main study comprised 30 focus group discussions in 26 organizations conducted in a wide variety of industries, including defense, aerospace, pharmaceuticals, electronics, and telecommunications. The participants had an average of 15.5 years of experience in several key areas of systems development, including software engineering, requirements management, software testing, system integration, systems analysis, maintenance, and software implementation. The participants are categorized into two distinct groups with respect to their traceability practices. These groups are referred to as low-end and high-end traceability users. Separate reference models for these two groups are discussed in the article.
- The IEEE standard 829-1983 (IEEE Standard for Software Test Documentation: IEEE/ANSI Standard) provides templates for test case specifications and test procedure specifications. A test case specification consists of the following components: test case specification identifier, test items, input specification, output specification, special environment needs, special procedural requirements, and test case dependencies. A test procedure specification consists of the following components: test procedure specification identifier, purpose, specific requirements, and procedure steps.
- Another approach to measuring test case effectiveness has been proposed by
Yuri Chernak ("Validating and Improving Test-Case Effectiveness," IEEE Software,
Vol. 18, No. 1, January/February 2001, pp. 81–86). The effectiveness metric called test case escaped is defined as
- TCE = number of defects found by test cases
- × 100% total number of defects
- The total number of defects in the above equation is the sum of the defects found by the test cases and the defects found by chance, which the author calls "side effects." Chernak illustrates his methodology with a client–server application using a baseline TCE value (<75 for this case) to evaluate test case effectiveness and make test process improvements. Incomplete test design and incomplete functional specifications were found to be the main causes of test escapes.
- Formal verification of test cases is presented in the article by K. Naik and B.
Sarikaya, "Test Case Verification by Model Checking," Formal Methods in Systems
Design, Vol. 2, June 1993, pp. 277–321. The authors identified four classes of safety properties and one liveness property and expressed them as formulas in branching time temporal logic. They presented a model checking algorithm to verify those properties.

<!-- p.385 -->
- REFERENCES

#### REFERENCES
1. H. S. Wang, S. R. Hsu, and J. C. Lin. A generalized optimal path-selection model for the structure
- program testing. Journal of Systems and Software, July, 1989, pp. 55–62.
2. O. Vinter. From Problem Reports to Better Products. In Improving Software Organizations: From
- Principles to Practice, L. Mathiassen, J. Pries-Heje, and O. Ngwenyama, Eds. Addison-Wesley,
- Reading, MA, 2002, Chapter 8.
3. M. Glinz and R. J. Wieringa. Stakeholders in Requirements Engineering. IEEE Software,
- March/April 2007, pp. 18–20.
4. N. Serrano and I. Ciordia. Bugzilla, ITtracker, and Other Bug Trackers. IEEE Software, March/April
- 2005, pp. 11–13.
5. D. Jacobs. Requirements Engineering So Things Don't Get Ugly. Crosstalk, the Journal of Defense
- Software Engineering, October 2004, pp. 19–25.
6. P. Carlshamre and B. Regnell. Requirements Lifecycle Management and Release Planning in
- Market-Driven Requirements Engineering Process. In Proceedings of the 11th International Work- shop on Database and Expert System Applications, Greenwich, UK, IEEE Computer Society Press,
- Piscataway, NJ, September 2000, pp. 961–966.
7. J. Bach. Risk and Requirements-Based Testing. IEEE Computer, June 1999, pp. 113–114.
8. B. J. Brown. Assurance of Quality Software. SEI Curriculum Module, SEI-CM-7-1.1, July 1987.
9. M. Lehman and J. Ramil. Software Evolution—Background, Theory, Practice. Information Pro-
- cessing Letters, October 2003, pp. 33–44.
10. O. C. Z. Gotel and A. C. W. Finkelstein. An Analysis of the Requirements Traceability Problem.
- In Proceedings of First International Conference on Requirements Engineering, Colorado Spring,
- IEEE Computer Society Press, Piscataway, NJ, 1994, pp. 94–101.
11. J. Karlsson and K. Ryan. A Cost-Value Approach for Prioritizing Requirements. IEEE Software,
- September/October 1997, pp. 67–74.
12. E. Carmel and S. Becker. A Process Model for Packaged Software Development. IEEE Transactions
- on Engineering Management, February 1995, pp. 50–61.
13. P. Soffer, L. Goldin, and T. Kuflik. A Unified RE Approach for Software Product Evolution. In
- Proceedings of SREP'05, Paris, Printed in Ireland by the University of Limerick, August 2005, pp.
14. C. W. Johnson and C. M. Holloway. Questioning the Role of Requirements Engineering in the
- Causes of Safety-Critical Software Failures. In Proceedings of the IET 1st International Conference on System Safety, IEEE Computer Society Press, Piscataway, NJ, London, June 2006.
15. S. L. Pfleeger. A Framework for Security Requirements. Computers & Security, October 1991, pp.
16. W. E. Howden. Validation of Scientific Programs. ACM Computing Surveys, June 1982, pp.
- Frame Relay/ATM PVC Network Inter-Working-Implementation Agreement, FRF.5. Frame Relay
- Forum, December 1994. Available at http://www.ipmplsforum.org/Approved/FRF.5/FRF5.TOC. shtml.
- Frame Relay/ATM PVC Service Inter-Working-Implementation Agreement, FRF.8. Frame Relay
- Forum, April 1995. Available at http://www.ipmplsforum.org/Approved/FRF.8/FRF8.TOC.shtml.
19. Internet Engineering Task Force (IETF). Multiprotocol Interconnect over Frame Relay, RFC 1490.
- IETF, July 1993. Available at http://www.apps.ietf.org/rfc/rfc1490.html.
20. Internet Engineering Task Force (IETF). Multiprotocol Encapsulation over AAL, RFC 1483. IETF,
- July 1993. Available at http://www.apps.ietf.org/rfc/rfc1483.html.

**Exercises**
1. Explain the difference between coverage metrics and traceability matrix.
2. Explain the difference between requirement testability and software testability.

<!-- p.386 -->
- SYSTEM TEST DESIGN
3. Justify the statement that software testability and fault tolerant are opposites to
- each other, and attaining both at the same time for the same piece of software is not feasible. When do you want high testability and when don't you during the life cycle of a critical software system? Justify your answer.
4. What are the differences between software testability and reliability? What is
- more important in a software: high testability or high reliability? Justify your answer.
5. In a software test project, the number of unit-, integration-, and system-level
- test cases specified are 250, 175, and 235, respectively. The number of test cases added during the unit, integration, and system testing phases are 75, 60, and 35, respectively. Calculate the TCDY for unit, integration, and system testing phases.
6. Prepare a checklist of items that will serve as the focal point for reviewing test
- cases.
7. Under what circumstances can the execution result of a test case be declared
- as blocked?
8. Implement the requirement model discussed in this chapter.
9. Implement the test factory model discussed in this chapter.
10. For your current test project, develop the test suite hierarchy and identify a
- test objective for each test case within each test (sub)group.
11. Develop detailed test cases using the schema defined in Table 11.6 as a template
- for the test objectives you identified in the previous exercise.
