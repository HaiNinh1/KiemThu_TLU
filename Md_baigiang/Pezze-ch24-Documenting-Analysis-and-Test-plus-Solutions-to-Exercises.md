# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 24: Documenting Analysis and Test plus Solutions to Exercises

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 477–564 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.477 -->

### Chapter 24

## Documenting Analysis and

## Test
Mature software processes include documentation standards for all the activities of the software process, including test and analysis activities. Documentation can be inspected to verify progress against schedule and quality goals and to identify problems, supporting process visibility, monitoring, and replicability.

#### Required Background
- Chapter 20
This chapter describes test and analysis strategy and plans, which are intertwined with documentation. Plans and strategy documents are part of quality documentation, and quality documents are used in process monitoring.

#### Overview
Documentation is an important element of the software development process, including the quality process. Complete and well-structured documents increase the reusability of test suites within and across projects. Documents are essential for maintaining a body of knowledge that can be reused across projects. Consistent documents provide a basis for monitoring and assessing the process, both internally and for external authorities where certification is desired. Finally, documentation includes summarizing and presenting data that forms the basis for process improvement. Test and analysis documentation includes summary documents designed primarily for human comprehension and details accessible to the human reviewer but designed primarily for automated analysis.
Documents are divided into three main categories: planning, specification, and reporting. Planning documents describe the organization of the quality process and include strategies and plans for the division or the company, and plans for individual projects. Specification documents describe test suites and test cases. A complete set of

<!-- p.478 -->
Documenting Analysis and Test
- W
- B
- XX - YY
- ZZ version number (if applicable)
alphanumeric identifier within a type item type
- "B" for Business Logic
- "W" for Web Presence analysis and test documentation
- WB05-YYZZ analysis and test strategy
- WB06-YYZZ analysis and test plan
- WB07-YYZZ test design specifications
- WB08-YYZZ test case specification
- WB09-YYZZ checklists
- WB10-YYZZ analysis and test logs
- WB11-YYZZ analysis and test summary reports
- WB12-YYZZ other analysis and test documents
Figure 24.1: Sample document naming conventions, compliant with IEEE standards.
analysis and test specification documents include test design specifications, test case specification, checklists, and analysis procedure specifications. Reporting documents include details and summary of analysis and test results.

#### Organizing Documents
In a small project with a sufficiently small set of documents, the arrangement of other project artifacts (e.g., requirements and design documents) together with standard content (e.g., mapping of subsystem test suites to the build schedule) provides sufficient organization to navigate through the collection of test and analysis documentation. In larger projects, it is common practice to produce and regularly update a global guide for navigating among individual documents.
- Mature processes require all documents to contain metadata that facilitate their management. Documents must include some basic information about its context in order to make the document self-contained, approval indicating the persons responsible for the document and document history, as illustrated in the template on page 457.
- Naming conventions help in quickly identifying documents. A typical standard for document names would include keywords indicating the general scope of the document, its nature, the specific document, and its version, as in Figure 24.1.

<!-- p.479 -->
- Organizing Documents

#### Chipmunk Document Template

#### Document Title
- Approvals issued by name signature date approved by name signature date distribution status
- (internal use only, restricted, ...) distribution list
- (people to whom the document must be sent)
- History version description
- Table of Contents
- List of sections.
- Summary
- Summarize the contents of the document. The summary should clearly explain the relevance of the document to its possible uses.
- Goals of the document
- Describe the purpose of this document: Who should read it, and why?
- Required documents and references
- Provide a reference to other documents and artifacts needed for understanding and exploiting this document. Provide a rationale for the provided references.
- Glossary
- Provide a glossary of terms required to understand this document.
- Section 1
- Section N

<!-- p.480 -->
Documenting Analysis and Test

#### Test Strategy Document
Analysis and test strategies (Chapter 20) describe quality guidelines for sets of projects, usually for an entire company or organization. Strategies, and therefore strategy documents, vary widely among organizations, but we can identify a few key elements that should be included in almost any well-designed strategy document. These are illustrated in the document excerpt on page 459.
- Strategy documents indicate common quality requirements across products. Reoverall quality quirements may depend on business conditions. For example, a company that produces safety-critical software may need to satisfy minimum dependability requirements defined by a certification authority, while a department that designs software embedded in hardware products may need to ensure portability across product lines. Some requirements on dependability and usability may be necessary to maintain brand image and market position. For example, a company might decide to require conformance to
W3C-WAI accessibility standards (see Chapter 22) uniformly across the product line.
- The strategy document sets out requirements on other quality documents, typically including an analysis and test plan, test design specifications, test case specifications, test logs, and test summary reports. Basic document requirements, such as naming and documentation quality versioning, follow standards for other project documentation, but quality documents may have additional, specialized requirements. For example, testing logs for avionics software may be required to contain references to the version of the simulator used for executing the test before installing the software on board the aircraft.

#### Analysis and Test Plan
While the format of an analysis and test strategy vary from company to company, the structure of an analysis and test plan is more standardized. A typical structure of a test and analysis plan includes information about items to be verified, features to be tested, the testing approach, pass and fail criteria, test deliverables, tasks, responsibilities and resources, and environment constraints. Basic elements are described in the sidebar on page 461.
- The overall quality plan usually comprises several individual plans of limited scope.
Each test and analysis plan should indicate the items to be verified through analysis or testing.
- They may include specifications or documents to be inspected, code to be items to be verified analyzed or tested, and interface specifications to undergo consistency analysis. They may refer to the whole system or part of it — like a subsystem or a set of units. Where the project plan includes planned development increments, the analysis and test plan indicates the applicable versions of items to be verified.
- For each item, the plan should indicate any special hardware or external software required for testing. For example, the plan might indicate that one suite of subsystem tests for a security package can be executed with a software simulation of a smart card reader, while another suite requires access to the physical device. Finally, for each item, the plan should reference related documentation, such as requirements and design specifications, and user, installation, and operations guides.
- A test and analysis plan may not address all aspects of software quality and testing

<!-- p.481 -->
- Analysis and Test Plan

#### An Excerpt of the Chipmunk Analysis and Test Strategy
- Document CP05-14.03: Analysis and Test Strategy
- Applicable Standards and Procedures
- Artifact
- Applicable Standards and Guidelines
- Web application
- Accessibility: W3C-WAI . . .
- Reusable component
- Inspection procedure: [WB12-03.12]
- (internally developed)
- External component
- Qualification procedure: [WB12-22.04]
- Documentation Standards
- Project documents must be archived according to the standard Chipmunk archive procedure
- [WB02-01.02]. Standard required documents include
- Document
- Content & Organization Standard
- Quality plan
- [WB06-01.03]
- Test design specifications
- [WB07-01.01] (per test suite)
- Test case specifications
- [WB08-01.07] (per test suite)
- Test logs
- [WB10-02.13]
- Test summary reports
- [WB11-01.11]
- Inspection reports
- [WB12-09.01]
- Analysis and Test Activities
- Tools
- The following tools are approved and should be used in all development projects. Exceptions require configuration committee approval and must be documented in the project plan.
- Fault logging
- Chipmunk BgT [WB10-23.01]
- Staff and Roles
- A development work unit consists of unit source code, including unit test cases, stubs, and har- nesses, and unit test documentation. A unit may be committed to the project baseline when the source code, test cases, and test results have passed peer review.
- References
- [WB02-01.02] Archive Procedure
- [WB06-01.03] Quality Plan Guidelines
- [WB07-01.01] Test Design Specifications
- [WB08-01.07]
- Test
- Case
- Specifications
- Guidelines
- Guidelines
- [WB11-01.11] Summary Reports Template
- [WB10-02.13] Test Log Template
- [WB11-09.01] Inspection Report Template
- [WB12-03.12] Standard Inspection Proce- dures
- [WB12-22.04] Quality Procedures for Soft-
- [WB12-23.01] BgT Installation Manual and ware Developed by Third Parties
- User Guide

<!-- p.482 -->
Documenting Analysis and Test activities. It should indicate the features to be verified and those that are excluded from consideration (usually because responsibility for them is placed elsewhere). For features to be analyzed or tested example, if the item to be verified includes a graphical user interface, the test and analysis plan might state that it deals only with functional properties and not with usability, which is to be verified separately by a usability and human interface design team.
- Explicit indication of features not to be tested, as well as those included in an analysis and test plan, is important for assessing completeness of the overall set of analysis and test activities. Assumption that a feature not considered in the current plan is covered at another point is a major cause of missing verification in large projects.
- The quality plan must clearly indicate criteria for deciding the success or failure of each planned activity, as well as the conditions for suspending and resuming analysis and test.
suspend and resume criteria
- Plans define items and documents that must be produced during verification. Test test deliverables deliverables are particularly important for regression testing, certification, and process improvement. We will see the details of analysis and test documentation in the next section.
- The core of an analysis and test plan is a detailed schedule of tasks. The schedule tasks and schedule is usually illustrated with GANTT and PERT diagrams showing the relation among tasks as well as their relation to other project milestones.1 The schedule includes the allocation of limited resources (particularly staff) and indicates responsibility for reresources and responsibilities sults.
- A quality plan document should also include an explicit risk plan with contingencies. As far as possible, contingencies should include unambiguous triggers (e.g., a date on which a contingency is activated if a particular task has not be completed) as well as recovery procedures.
- Finally, the test and analysis plan should indicate scaffolding, oracles, and any environmental needs other software or hardware support required for test and analysis activities.

#### Test Design Specification Documents
Design documentation for test suites and test cases serve essentially the same purpose as other software design documentation, guiding further development and preparing for maintenance. Test suite design must include all the information needed for initial selection of test cases and maintenance of the test suite over time, including rationale and anticipated evolution. Specification of individual test cases includes purpose, usage, and anticipated changes.
- Test design specification documents describe complete test suites (i.e., sets of test cases that focus on particular aspects, elements, or phases of a software project). They may be divided into unit, integration, system, and acceptance test suites, if we organize them by the granularity of the tests, or functional, structural, and performance test suites, if the primary organization is based on test objectives. A large project may include many test design specifications for test suites of different kinds and granularity,
1Project scheduling is discussed in more detail in Chapter 20.

<!-- p.483 -->
- Test Design Specification Documents

#### A Standard Organization of an Analysis and Test Plan
- Analysis and test items:
- The items to be tested or analyzed. The description of each item indicates version and instal- lation procedures that may be required.
- Features to be tested:
- The features considered in the plan.
- Features not to be tested:
- Features not considered in the current plan.
- Approach:
- The overall analysis and test approach, sufficiently detailed to permit identification of the major test and analysis tasks and estimation of time and resources.
- Pass/Fail criteria:
- Rules that determine the status of an artifact subjected to analysis and test.
- Suspension and resumption criteria:
- Conditions to trigger suspension of test and analysis activities (e.g., an excessive failure rate) and conditions for restarting or resuming an activity.
- Risks and contingencies:
- Risks foreseen when designing the plan and a contingency plan for each of the identified risks.
- Deliverables:
- A list all A&T artifacts and documents that must be produced.
- Task and schedule:
- A complete description of analysis and test tasks, relations among them, and relations be- tween A&T and development tasks, with resource allocation and constraints. A task schedule usually includes GANTT and PERT diagrams.
- Staff and responsibilities:
- Staff required for performing analysis and test activities, the required skills, and the allocation of responsibilities among groups and individuals. Allocation of resources to tasks is described in the schedule.
- Environmental needs:
- Hardware and software required to perform analysis or testing activities.

<!-- p.484 -->
Documenting Analysis and Test and for different versions or configurations of the system and its components. Each specification should be uniquely identified and related to corresponding project documents, as illustrated in the sidebar on page 463.
- Test design specifications identify the features they are intended to verify and the approach used to select test cases. Features to be tested should be cross-referenced to relevant parts of a software specification or design document. The test case selection approach will typically be one of the test selection techniques described in Chapters 10 through 16 with documentation on how the technique has been applied.
- A test design specification also includes description of the testing procedure and pass/fail criteria. The procedure indicates steps required to set up the testing environment and perform the tests, and includes references to scaffolding and oracles. Pass/fail criteria distinguish success from failure of a test suite as a whole. In the simplest case a test suite execution may be determined to have failed if any individual test case execution fails, but in system and acceptance testing it is common to set a tolerance level that may depend on the number and severity of failures.
- A test design specification logically includes a list of test cases. Test case specifications may be physically included in the test design specification document, or the logical inclusion may be implemented by some form of automated navigation. For example, a navigational index can be constructed from references in test case specifications.
- Individual test case specifications elaborate the test design for each individual test case, defining test inputs, required environmental conditions and procedures for test execution, as well as expected outputs or behavior. The environmental conditions may include hardware and software as well as any other requirements. For example, while most tests should be executed automatically without human interaction, intervention of personnel with certain special skills (e.g., a device operator) may be an environmental requirement for some.
- A test case specification indicates the item to be tested, such as a particular module or product feature. It includes a reference to the corresponding test design document and describes any dependence on execution of other test cases. Like any standard document, a test case specification is labeled with a unique identifier. A sample test case specification is provided on page 464.

#### Test and Analysis Reports
Reports of test and analysis results serve both developers and test designers. They identify open faults for developers and aid in scheduling fixes and revisions. They help test designers assess and refine their approach, for example, noting when some class of faults is escaping early test and analysis and showing up only in subsystem and system testing (see Section 20.6, page 389).
- A prioritized list of open faults is the core of an effective fault handling and repair procedure. Failure reports must be consolidated and categorized so that repair effort can be managed systematically, rather than jumping erratically from problem to problem and wasting time on duplicate reports. They must be prioritized so that effort is not

<!-- p.485 -->
- Test and Analysis Reports

#### Functional Test Design Specification of check configuration
- Test Suite Identifier
- WB07-15.01
- Features to Be Tested
- Functional test for check configuration, module specification WB02-15.32.a
- Approach
- Combinatorial functional test of feature parameters, enumerated by category- partition method over parameter table on page 3 of this document.b
- Procedure
- Designed for conditional inclusion in nightly test run. Build target T02 15 32 11 includes
- JUnit harness and oracles, with test reports directed to standard test log. Test environ- ment includes table MDB 15 32 03 for loading initial test database state.
- Test casesc
- WB07-15.01.C01 malformed model number
- WB07-15.01.C02 model number not in DB
- WB07-15.01.C09d valid model number with all legal required slots and some legal optional slots
- WB07-15.01.C19 empty model DB
- WB07-15.01.C23 model DB with a single element
- WB07-15.01.C24 empty component DB
- WB07-15.01.C29 component DB with a single element
- Pass/Fail Criterion
- Successful completion requires correct execution of all test cases with no violations in test log.
aAn excerpt of specification WB02-15.32 is presented in Figure 11.1, page 182.
bReproduced in Table 11.1, page 187.
cThe detailed list of test cases is produced automatically from the test case file, which in turn is generated from the specification of categories and partitions. The test suite is implicitly referenced by individual test case numbers (e.g., WB07-15.01.C09 is a test case in test suite WB07-15.01).
dSee sample test case specification, page 464.

<!-- p.486 -->
Documenting Analysis and Test

#### Test Case Specification for check configuration
Test Case Identifier
WB07-15.01.C09a
Test items
Module check configuration of the Chipmunk Web presence system, business logic subsystem.
Input specification
Test Case Specification:
Model No.
- valid
No. of required slots for selected model (#SMRS)
- many
No. of optional slots for selected model (#SMOS)
- many
Correspondence of selection with model slots
- complete
No. of required components with selection̸ = empty
- = No. of required slots
No. of optional components with select̸ = empty
- < No. of optional slots
Required component selection
- all valid
Optional component selection
- all valid
No. of models in DB
- many
No. of components in DB
- many
Test case:
Model number
- Chipmunk C20
#SMRS
Screen
- 13"
Processor
- Chipmunk II plus
Hard disk
- 30 GB
RAM
- 512 MB
OS
- RodentOS 3.2 Personal Edition
#SMOS
External storage device
- DVD player
Output Specification return value valid
Environment Needs
Execute with ChipmunkDBM v3.4 database initialized from table MDB 15 32 03.
Special Procedural Requirements none
Intercase Dependencies none aThe prefix WB07-15.01 implicitly references a test suite to which this test case directly belongs. That test suite may itself be a component of higher level test suites, so logically the test case also belongs to any of those test suites. Furthermore, some additional test suites may be composed of selections from other test suites.

<!-- p.487 -->
- Test and Analysis Reports squandered on faults of relatively minor importance while critical faults are neglected or even forgotten.
Other reports should be crafted to suit the particular needs of an organization and project, including process improvement as described in Chapter 23. Summary reports serve primarily to track progress and status. They may be as simple as confirmation that the nightly build-and-test cycle ran successfully with no new failures, or they may provide somewhat more information to guide attention to potential trouble spots. Detailed test logs are designed for selective reading, and include summary tables that typically include the test suites executed, the number of failures, and a breakdown of failures into those repeated from prior test execution, new failures, and test cases that previously failed but now execute correctly.
In some domains, such as medicine or avionics, the content and form of test logs may be prescribed by a certifying authority. For example, some certifications require test execution logs signed by both the person who performed the test and a quality inspector, who ascertains conformance of the test execution with test specifications.

#### Open Research Issues
Many available tools generate documentation from test execution records and the tables used to generate test specifications, minimizing the extra effort of producing documents in a useful form. Test design derived automatically or semiautomatically from design models is growing in importance, as is close linking of program documentation with source code, ranging from simple comment extraction and indexing like Javadoc to sophisticated hypermedia systems. In the future we should see these trends converge, and expect to see test documentation fit in an overall framework for managing and navigating information on a software product and project.

#### Further Reading
The guidelines in this chapter are based partly on IEEE Standard 829-1998 [Ins98].
Summary reports must convey information efficiently, managing both overview and access to details. Tufte's books on information design are useful sources of principles and examples. The second [Tuf90] and fourth [Tuf06] volumes in the series are particularly relevant. Experimental hypermedia software documentation systems [ATWJ00]
hint at possible future systems that incorporate test documentation with other views of an evolving software product.

#### Exercises
24.1. Agile software development methods (XP, Scrum, etc.) typically minimize documentation written during software development. Referring to the sidebar on page 381, identify standard analysis and test documents that could be generated automatically or semiautomatically or replaced with functionally equivalent, automatically generated documentation during an XP project.

<!-- p.488 -->
Documenting Analysis and Test
24.2. Test documents may become very large and unwieldy. Sometimes a more com-
- pact specification of several test cases together is more useful than individual specifications of each test case. Referring to the test case specification on page
- 464, design a tabular form to compactly document a suite of similar test case specifications.
24.3. Design a checklist for inspecting test design specification documents.
24.4. The Chipmunk Web presence project is starting up, and it has been decided that
- all project artifacts, including requirements documents, documentation in En- glish, Italian, French, and German, source code, test plans, and test suites, will be managed in one or more CVS repositories.2
- The project team is divided between Milan, Italy, and Eugene, Oregon. What are the main design choices and issues you will consider in designing the organization of the version control repositories?
2If you are more familiar with another version control system, such as Subversion or Perforce, you may substitute it for CVS.

<!-- p.489 -->

## Bibliography
[ABC82]
- Richards W. Adrion, Martha A. Branstad, and John C. Cherniavsky. Val- idation, verification, and testing of computer software. ACM Computing
- Surveys, 14(2):159–192, June 1982.
- Alfred V. Aho, Ravi Sethi, and Jeffrey D. Ullman. Compilers: Principles,
[ASU86]
- Techniques, and Tools. Addison-Wesley Longman, Boston, 1986.
[ATWJ00]
- Kenneth M. Anderson, Richard N. Taylor, and E. James Whitehead Jr.
- Chimera: Hypermedia for heterogeneous software development environ- ments. ACM Transactions on Information Systems, 18(3):211–245, July
- Usability Testing and Research.
[Bar01]
- Carol M. Barnum.
- Allyn & Bacon,
- Needham Heights, MA, 2001.
- Boris Beizer. Black-Box Testing: Techniques for Functional Testing of
[Bei95]
- Software and Systems. John Wiley and Sons, New York, 1995.
[BGM91]
- Gilles Bernot, Marie Claude Gaudel, and Bruno Marre. Software testing based on formal specifications: A theory and a tool. Software Engineer- ing Journal, 6(6):387–405, November 1991.
[BHC+94]
- Inderpal Bhandari, Michael J. Halliday, Jarir Chaar, Kevin Jones,
- Janette S. Atkinson, Clotilde Lepori-Costello, Pamela Y. Jasper, Eric D.
- Tarver, Cecilia Carranza Lewis, and Masato Yonezawa. In-process im-
- IBM Systems Journal, provement through defect data interpretation.
- 33(1):182–214, 1994.
- Con-
[BHG87]
- Philip A. Bernstein, Vassos Hadzilacos, and Nathan Goodman. currency Control and Recovery in Database Systems. Addison-Wesley,
- Boston, 1987.
- Robert V. Binder. Testing Object-Oriented Systems, Models, Patterns,
[Bin00]
- and Tools. Addison-Wesley, Boston, 2000.
- Computer Security: Art and Science.
[Bis02]
- Matt Bishop.
- Addison-Wesley
- Professional, Boston, 2002.

<!-- p.490 -->
BIBLIOGRAPHY
- Barry W. Boehm. Software Engineering Economics. Prentice Hall, En-
[Boe81]
- glewood Cliffs, NJ, 1981.
- Ugo Buy, Alessandro Orso, and Mauro Pezz´e.
[BOP00]
- Automated testing of classes. In Proceedings of the International Symposium on Software Test- ing and Analysis (ISSTA), pages 39–48, Portland, OR, 2000.
[BPS00]
- William R. Bush, Jonathan D. Pincus, and David J. Sielaff. A static an- alyzer for finding dynamic programming errors. Software: Practice &
- Experience, 30:775–802, 2000.
[BR01a]
- Thomas Ball and Sriram K. Rajamani. Automatically validating temporal safety properties of interfaces. In SPIN '01: Proceedings of the 8th Inter- national SPIN Workshop on Model Checking of Software, pages 103–122,
- Toronto, Ontario, Canada, 2001. Springer-Verlag.
[BR01b]
- Thomas Ball and Sriram K. Rajamani. Bebop: a path-sensitive interpro- cedural dataflow engine. In PASTE '01: Proceedings of the 2001 ACM
- SIGPLAN-SIGSOFT Workshop on Program Analysis for Software Tools and Engineering, pages 97–103, Snowbird, UT, 2001.
[Bry86]
- Randal E. Bryant. Graph-based algorithms for boolean function manipu- lation. IEEE Transactions on Computers, 35(8):677–691, 1986.
[Bry92]
- Randal E. Bryant. Symbolic boolean manipulation with ordered binary- decision diagrams. ACM Computing Surveys, 24(3):293–318, 1992.
[BSW69]
- K. A. Bartlett, R. A. Scantlebury, and P. T. Wilkinson. A note on reliable full-duplex transmission over half-duplex lines. Communications of the
- ACM, 12(5):260–261, May 1969.
[CBC+92]
- Ram Chillarege, Inderpal S. Bhandari, Jarir K. Chaar, Michael J. Halli- day, Diane S. Moebus, Bonnie K. Ray, and Man-Yuen Wong. Orthogo- nal defect classification—A concept for in-process measurements. IEEE
- Transactions on Software Engineering, 18(11):943–956, 1992.
[CC77]
- Patrick Cousot and Radhia Cousot. Abstract interpretation: A unified lattice model for static analysis of programs by construction of approxi- mation of fixpoints. In ACM Symposium on Principles of Programming
- Languages, pages 238–252, Los Angeles, CA, January 1977.
[CCD+80]
- Augusto Celentano, Stefano Crespi Reghizzi, Pier Luigi Della Vigna,
- Carlo Ghezzi, G. Granata, and F. Savoretti. Compiler testing using a sen- tence generator. Software — Practice & Experience, 10:897–918, 1980.
[CDFP97]
- David M. Cohen, Siddhartha R. Dalal, Michael L. Fredman, and Gard- ner C. Patton.
- The AETG system: An approach to testing based on
- IEEE Transactions on Software Engineering, combinatiorial design.
- 23(7):437–444, July 1997.

<!-- p.491 -->
- BIBLIOGRAPHY
[CHBC93]
- Jarir Chaar, Michael J. Halliday, Inderpal S. Bhandari, and Ram
- Chillarege. In-process evaluation for software inspection and test. IEEE
- Transactions on Software Engineering, 19(11):1055–1070, November
[Cla76]
- Lori A. Clarke. A system to generate test data and symbolically execute programs. IEEE Transactions on Software Engineering, SE-2(3):215–
- 222, September 1976.
[CPDGP01] Alberto Coen-Porisini, Giovanni Denaro, Carlo Ghezzi, and Mauro
- Pezz`e. Using symbolic execution for verifying safety-critical systems. In
- Proceedings of the 8th European Software Engineering Conference held jointly with the 9th ACM SIGSOFT International Symposium on Foun- dations of Software Engineering (ESEC/FSE-9), pages 142–151, Vienna,
- Austria, 2001.
[CPRZ89]
- Lori Clarke, Andy Podgurski, Debra Richardson, and Steven J. Zeil. A formal evaluation of data flow path selection criteria. IEEE Transactions on Software Engineering, 15(11):1318–1332, 1989.
[DCCN04]
- Matthew B. Dwyer, Lori A. Clarke, Jamieson M. Cobleigh, and Gleb
- Naumovich. Flow analysis for verifying properties of concurrent soft- ware systems. ACM Transactions on Software Engineering and Method- ologies, 13(4):359–430, 2004.
[DF94]
- Roong-Ko Doong and Phyllis G. Frankl. The ASTOOT approach to test- ing object-oriented programs. ACM Transactions on Software Engineer- ing and Methodology, 3(2):101–130, April 1994.
[DGK+88]
- Richard A. DeMillo, D.S. Guindi, Kim King, Mike M. McCracken, and
- A. Jefferson Offut. An extended overview of the Mothra software testing environment. In Proceedings of the 2nd Workshop on Software Testing,
- Verification, and Analysis (TAV), Banff, Alberta, 1988.
[Dij72]
- Edsgar W. Dijkstra. Notes on structured programming. In O. J. Dahl,
- E. W. Dijkstra, and C. A. R. Hoare, editors, Structured Programming.
- Academic Press, London, 1972.
- Tom DeMarco and Timothy Lister. Peopleware (2nd ed.): Productive
[DL99]
- Projects and Teams. Dorset House, New York, 1999.
[DLS78]
- Richard A. DeMillo, Richard J. Lipton, and Frederick G. Sayward. Hints on test data selection: Help for the practicing programmer. IEEE Com- puter, 11(4):34–41, 1978.
- Joe W. Duran and Simeon Ntafos. A report on random testing. In ICSE
[DN81]
- '81: Proceedings of the 5th International Conference on Software Engi- neering, pages 179–183, San Diego, CA, 1981.

<!-- p.492 -->
BIBLIOGRAPHY
- Giovanni Denaro and Mauro Pezz`e;. An empirical evaluation of fault-
[DP02]
- proneness models. In Proceedings of the 24th International Conference on Software Engineering (ICSE), pages 241–251, Orlando, Florida, 2002.
[DRW03]
- Alastair Dunsmore, Marc Roper, and Murray Wood. The development and evaluation of three diverse techniques for object-oriented code in- spection. IEEE Transactions on Software Engineering, 29(8):677–686,
[ECGN01]
- Michael D. Ernst, Jake Cockrell, William G. Griswold, and David Notkin.
- Dynamically discovering likely program invariants to support program evolution. IEEE Transactions on Software Engineering, 27(2):99–123,
- February 2001.
- Michal E. Fagan. Advances in software inspections. IEEE Transactions
[Fag86]
- on Software Engineering, 12(7):744–751, 1986.
[FHLS98]
- Phyllis Frankl, Richard Hamlet, Bev Littlewood, and Lorenzo Strigini.
- Evaluating Testing methods by Delivered Reliability. IEEE Transactions on Software Engineering, 24(8):586–601, 1998.
[FI98]
- Phyllis G. Frankl and Oleg Iakounenko. Further empirical studies of test effectiveness. In Proceedings of the ACM SIGSOFT 6th International
- Symposium on the Foundations of Software Engineering (FSE), volume
- 23, 6 of Software Engineering Notes, pages 153–162, New York, Novem- ber 3–5 1998. ACM Press.
- Robert W. Floyd. Assigning meanings to programs. In Proceedings of
[Flo67]
- the Symposium on Applied Mathematics, volume 19, pages 19–32, Prov- idence, RI, 1967. American Mathematical Society.
[FO76]
- Lloyd D. Fosdick and Leon J. Osterweil. Data flow analysis in software reliability. ACM Computing Surveys, 8(3):305–330, 1976.
[FvBK+91] Susumu Fujiwara, Gregor von Bochmann, Ferhat Khendek, Mokhtar
- Amalou, and Abderrazak Ghedamsi. Test selection based on finite state models. IEEE Transactions on Software Engineering, 17(6):591–603,
- June 1991.
[FW93]
- Phyllis. G. Frankl and Elaine G. Weyuker. Provable improvements on branch testing. IEEE Transactions on Software Engineering, 19(10):962–
- 975, October 1993.
[GG75]
- John B. Goodenough and Susan L. Gerhart. Toward a theory of test data selection. IEEE Transactions on Software Engineering, 1(2):156–173,
- Tom Gilb and Dorothy Graham. Software Inspection. Addison-Wesley
[GG93]
- Longman, Boston, 1993.

<!-- p.493 -->
- BIBLIOGRAPHY
[GH99]
- Angelo Gargantini and Connie Heitmeyer.
- Using model checking to generate tests from requirements specifications. In Proceedings of the
- 7th European Software Engineering Conference held jointly with the
- 7th ACM SIGSOFT Symposium on Foundations of Software Engineering
- (ESEC/FSE), pages 146–162, Toulouse, France, September 6–10 1999.
[GHK+98]
- Todd Graves, Mary Jean Harrold, Jung-Min Kim, Adam Porter, and
- Gregg Rothermel. An empirical study of regression test selection tech- niques. In Proceedings of the 20th International Conference on Soft- ware Engineering (ICSE), pages 188–197. IEEE Computer Society Press,
- April 1998.
- Carlo Gezzi, Mehdi Jazayeri, and Dino Mandrioli. Fundamentals of Soft-
[GJM02]
- ware Engineering. Prentice Hall PTR, Upper Saddle River, NJ, 2nd edi- tion, 2002.
[GMH81]
- John Gannon, Paul McMullin, and Richard Hamlet. Data abstraction, implementation, specification, and testing. ACM Transactions on Pro- gramming Languages and Systems, 3(3):211–223, 1981.
[Gou83]
- John S. Gourlay.
- A mathematical framework for the investigation of
- IEEE Transactions on Software Engineering, 6(11):086–709, testing.
- November 1983.
[GS94]
- Robert B. Grady and Tom Van Slack.
- Key lessons in achieving widespread inspection use. IEEE Software, 11(4):46–57, 1994.
[Gut77]
- John Guttag. Abstract data types and the development of data structures.
- Communications of the ACM, 20(6):396–404, 1977.
[HA05]
- Hanna Hulkko and Pekka Abrahamsson. A multiple case study on the impact of pair programming on product quality. In Proceedings of the
- 27th International Conference on Software Engineering (ICSE), pages
- 495–504, St. Louis, MO, 2005.
- Richard G. Hamlet. Testing programs with the aid of a compiler. IEEE
[Ham77]
- Transactions on Software Engineering, 3(4):279–290, July 1977.
- Kenneth V. Hanford. Automatic generation of test cases. IBM Systems
[Han70]
- Journal, 4:242–257, 1970.
[HDW04]
- Mats P.E. Heimdahl, George Devaraj, and Robert J. Weber. Specification test coverage adequacy criteria = specification test generation inadequacy criteria? In Proceedings of the Eighth IEEE International Symposium on
- High Assurance Systems Engineering (HASE), pages 178–186, Tampa,
- Florida, March 2004.
- P. Herman. A data flow analysis approach to program testing. The Aus-
[Her76]
- tralian Computer Journal, November 1976.

<!-- p.494 -->
BIBLIOGRAPHY
[Hin01]
- Michael Hind. Pointer analysis: haven't we solved this problem yet?
- In Proceedings of the ACM SIGPLAN-SIGSOFT workshop on Program analysis for software tools and engineering, pages 54–61, Snowbird, UT,
[HJ92]
- Reed Hastings and Bob Joyce. Purify: Fast detection of memory leaks and access errors. In Proceedings of the Winter USENIX Conference, pages 125–136. USENIX Association, January 1992.
[HJMS03]
- Thomas A. Henzinger, Ranjit Jhala, Rupak Majumdar, and Gregoire
- Sutre. Software verification with blast. In Proceedings of the Tenth Inter- national Workshop on Model Checking of Software (SPIN), volume 2648 of Lecture Notes in Computer Science, pages 235–239. Springer-Verlag,
[HK76]
- Sidney L. Hantler and James C. King. An introduction to proving the correctness of programs. ACM Computing Surveys, 8(3):331–353, 1976.
- Ted Husted and Vincent Massol. JUnit in Action. Manning Publications,
[HM03]
- Greenwich, CT, 2003.
[HMF92]
- Mary Jean Harrold, John D. McGregor, and Kevin J. Fitzpatrick. Incre- mental Testing of Object-Oriented Class Structures. In Proceedings of the 14th International Conference on Software Engineering, pages 68–
- 80, Melbourne, Australia, May 1992.
- C. A. R. Hoare. An axiomatic basis for computer programming. Com-
[Hoa69]
- munications of the ACM, 12(10):576–580, 1969.
- Gerard J. Holzmann. The model checker SPIN. IEEE Transactions on
[Hol97]
- Software Engineering, 23(5):279–295, 1997.
- Gerard J. Holzmann. The SPIN Model Checker: Primer and Reference
[Hol03]
- Manual. Addison-Wesley Professional, Boston, 2003.
[How75]
- William E. Howden. Methodology for the generation of program test data. IEEE Transactions on Computers, 24(5):554–560, May 1975.
- William E. Howden. Reliability of the path analysis testing strategy. IEEE
[How76]
- Transactions on Software Engineering, 2(3):208–215, 1976.
[How77]
- William E. Howden. Symbolic testing and the DISSECT symbolic evalu- ation system. IEEE Transactions on Software Engineering, SE–3(4):266–
- 278, July 1977.
[How78]
- William E. Howden. An evaluation of the effectiveness of symbolic test- ing. Software: Practice & Experience, 8:381–397, 1978.
[How82]
- William E. Howden. Weak mutation testing and completeness of test sets.
- IEEE Transactions on Software Engineering, 8(4):371–379, July 1982.

<!-- p.495 -->
- BIBLIOGRAPHY
- Michael R. A. Huth and Mark D. Ryan. Logic in Computer Science:
[HR00]
- Modelling and Reasoning about Systems. Cambridge University Press,
[HT90]
- Richard Hamlet and Ross Taylor. Partition testing does not inspire con- fidence. IEEE Transactions on Software Engineering, 16(12):206–215,
- December 1990.
- Daniel M. Hoffman and David M. Weiss, editors. Software Fundamen-
[HW01]
- tals: Collected Papers by David L. Parnas. Addison-Wesley Longman,
- Boston, 2001.
[Ins98]
- Institute of Electrical and Electronics Engineers. Software test documen- tation — IEEE Std 829-1998. Technical report, IEEE, New York, 1998.
[Ins02]
- Institute of Electrical and Electronics Engineers. IEEE standard for soft- ware quality assurance plans — IEEE Std 730-2002. Technical report,
- IEEE, New York, 2002.
[Jaa03]
- Ari Jaaksi. Assessing software projects: Tools for business owners. In
- Proceedings of the 9th European Software Engineering Conference held jointly with 10th ACM SIGSOFT International Symposium on Founda- tions of Software Engineering (ESEC/FSE), pages 15–18, Helsinki, Fin- land, September 2003.
- Daniel Jackson. Alloy: a lightweight object modelling notation. ACM
[Jac02]
- Transactions on Software Engineering and Methodology, 11(2):256–290,
[JN95]
- Neil D. Jones and Flemming Nielson.
- Abstract interpretation:
- A semantics-based tool for program analysis. In S. Abramsky, Dov M. Gab- bay, and T.S.E. Maibaum, editors, Handbook of Logic in Computer Sci- ence, volume 4, Semantic Modelling, pages 527–636. Clarendon Press,
- Oxford, UK, 1995.
[KE85]
- Richard A. Kemmerer and Steven T. Eckman.
- UNISEX: A UNIX- based symbolic EXecutor for Pascal. Software: Practice & Experience,
- 15(5):439–458, 1985.
[KM93]
- John C. Knight and E. Ann Myers. An improved inspection technique.
- Commununications of the ACM, 36(11):51–61, 1993.
[KP02]
- Jung-Min Kim and Adam Porter. A history-based test prioritization tech- nique for regression testing in resource constrained environments. In Pro- ceedings of the 24th International Conference on Software Engineering, pages 119–129, Orlando, FL, 2002.
[Lam89]
- Leslie Lamport. A simple approach to specifying concurrent systems.
- Commununications of the ACM, 32(1):32–45, 1989.

<!-- p.496 -->
BIBLIOGRAPHY
[LD03]
- Michele Lanza and Stephane Ducasse. Polymetric views - a lightweight visual approach to reverse engineering. IEEE Transactions on Software
- Engineering, 29(9):782–795, September 2003.
- Nancy G. Leveson. Safeware: System Safety and Computers. Addison-
[Lev95]
- Wesley, Boston, 1995.
- Nancy G. Leveson. Role of software in spacecraft accidents. Journal of
[Lev04]
- Spacecraft and Rockets, 41(4), July-August 2004.
[Lio96]
- Jacques-Louis Lions.
- ARIANE 5 flight 501 failure: Report of the inquiry board.
- European Space Agency press release. Originally ap- peared at http://www.esrin.esa.it/htdocs/tidc/Press/
- Press96/ariane5rep.html. Reproduced at http://www.cs. berkeley.edu/∼demmel/ma221/ariane5rep.html,
- July
[LK83]
- Janusz Laski and Bogdan Korel. A data flow oriented program testing strategy. IEEE Transactions on Software Engineering, 9(5):33–43, 1983.
[LPS02]
- Marek Leszak, Dewayne E. Perry, and Dieter Stoll. Classification and evaluation of defects in a project retrospective. The Journal of Systems and Software, 61(3):173–187, April 2002.
- The Craft of Software Testing: Subsystems Testing In-
[Mar97]
- Brian Marick. cluding Object-Based and Object-Oriented Testing. Prentice-Hall, En- glewood Cliffs, NJ, 1997.
- Thomas McCabe. Structured Testing. IEEE Computer Society Press,
[McC83]
- George H. Mealy. A method for synthesizing sequential circuits. Bell
[Mea55]
- System Technical Journal, 34:1045–1079, 1955.
[MF96]
- Delia I. S. Marx and Phyllis G. Frankl. The path-wise approach to data flow testing with pointer variables. In Proceedings of the 1996 Interna- tional Symposium on Software Testing and analysis, pages 135–146, New
- York, January 8–10 1996. ACM Press.
[Moo56]
- Edward F. Moore. Gedanken experiments on sequential machines. In
- Automata Studies, pages 129–153. Princeton University Press, Princeton,
- NJ, 1956.
- Larry J. Morell. A theory of fault-based testing. IEEE Transactions on
[Mor90]
- Software Engineering, 16(8):844–857, August 1990.
[MP43]
- Warren Sturgis McCulloch and Walter Harry Pitts. A logical calculus of the ideas immanent in nervous activity. Bulletin of Mathematical Bio- physics, 5(115), 1943. Reprinted in Neurocomputing: Foundations of
- Research, 1988, MIT Press, Cambridge MA.

<!-- p.497 -->
- BIBLIOGRAPHY
[MS03]
- Atif M. Memon and Mary Lou Soffa. Regression testing of GUIs. In
- Proceedings of the 9th European Software Engineering Conference held jointly with 11th ACM SIGSOFT International Symposium on Founda- tions of Software Engineering (ESEC/FSE), pages 118–127, Helsinki,
- Finland, 2003.
- John D. Musa. Software Reliability Engineering: More Reliable Software
[Mus04]
- Faster And Cheaper. Authorhouse, second edition, 2004.
- Glenford Myers. The Art of Software Testing. John Wiley and Sons, New
[Mye79]
- York, 1979.
- Jakob Nielsen. Designing Web Usability: The Practice of Simplicity. New
[Nie00]
- Riders Publishing, Indianapolis, IN, 2000.
- The Design of Everyday Things.
[Nor90]
- Donald A. Norman.
- Double- day/Currency ed., 1990.
[OAFG98]
- Thomas Ostrand, Aaron Anodide, Herbert Foster, and Tarak Goradia.
- A visual test development environment for GUI systems. In Proceed- ings of the ACM SIGSOFT International Symposium on Software Testing and Analysis (ISSTA), volume 23,2 of ACM Software Engineering Notes, pages 82–92, New York, March 2–5 1998. ACM Press.
[OB88]
- Thomas J. Ostrand and Marc J. Balcer. The category-partition method for specifying and generating functional tests. Communications of the ACM,
- 31(6):676–686, June 1988.
[OO90]
- Kurt M. Olender and Leon J. Osterweil. Cecil: A sequencing constraint language for automatic static analysis generation. IEEE Transactions on
- Software Engineering, 16(3):268–280, 1990.
[OO92]
- Kurt M. Olender and Leon J. Osterweil. Interprocedural static analysis of sequencing constraints. ACM Transactions on Software Engineering and
- Methodologies, 1(1):21–52, 1992.
- Alessandro Orso. Integration Testing of Object-Oriented Software. PhD
[Ors98]
- thesis, Politecnico di Milano, 1998.
[PJ97]
- Adam A. Porter and Philip M. Johnson. Assessing software review meet- ings: Results of a comparative analysis of two experimental studies. IEEE
- Transactions on Software Engineering, 23(3):129–145, March 1997.
[PP98]
- Dennis K. Peters and David L. Parnas. Using Test Oracles Generated from Program Documentation. IEEE Transactions on Software Engineer- ing, 24(3):161–173, 1998.
[PPP+97]
- James M. Perpich, Dewayne E. Perry, Adam A. Porter, Lawrence G.
- Votta, and Michael W. Wade. Anywhere, anytime code inspections: Us- ing the web to remove inspection bottlenecks in large-scale software de- velopment. In Proceedings of the International Conference on Software
- Engineering (ICSE), Boston, Massachusetts, 1997.

<!-- p.498 -->
BIBLIOGRAPHY
[PPW+05]
- Alexander Pretschner, Wolfgang Prenninger, Stefan Wagner, Christian
- K¨uhnel, M. Baumgartner, B. Sostawa, R. Z¨olch, and T. Stauner. One evaluation of model-based testing and its automation. In Proceedings of the 27th international Conference on Software Engineering (ICSE), pages
- 392–401, St. Louis, MO, 2005.
- Mauro Pezz`e, Richard Taylor, and Michal Young.
[PTY95]
- Graph models for reachability analysis of concurrent programs. ACM Transactions on Soft- ware Engineering and Methodologies, 4(2):171–213, April 1995.
[PW85]
- David L. Parnas and David M. Weiss. Active design reviews: principles
- In Proceedings of the 8th International Conference on and practices.
- Software Engineering (ICSE), pages 132–136, London, England, 1985.
[PY99]
- Christina Pavlopoulou and Michal Young. Residual test coverage moni- toring. In Proceedings of the International Conference on Software En- gineering (ICSE), pages 277–284, 1999.
[RAO92]
- Debra J. Richardson, Stephanie Leif Aha, and T. Owen O'Malley.
- In Proceedings
- Specification-based test oracles for reactive systems. of the 14th International Conference on Software Engineering (ICSE), pages 105–118, Melbourne, Australia, 1992.
[RH97]
- Gregg Rothermel and Mary Jean Harrold. A safe, efficient regression test
- ACM Transactions on Software Engineering and selection technique.
- Methodology, 6(2):173–210, April 1997.
[Ros95]
- David S. Rosenblum. A practical approach to programming with asser- tions. IEEE Transactions on Software Engineering, 21(1):19–31, 1995.
[ROT89]
- Debra J. Richardson, Owen O'Malley, and Cynthia Tittle. Approaches to specification-based testing. In Proceedings of the ACM SIGSOFT Sym- posium on Software Testing, Analysis, and Verification (ISSTA 89), 1989.
[RRL99]
- Atanas Rountev, Barbara G. Ryder, and William Landi. Data-flow anal- ysis of program fragments. In Proceedings of the 7th European Software
- Engineering Conference held jointly with the 7th ACM International Sym- posium on Foundations of Software Engineering(ESEC/FSE), pages 235–
- 252, Toulouse, France, 1999. Springer-Verlag.
[Rus91]
- Glen W. Russell. Experience with inspection in ultralarge-scale develop- ment. IEEE Software, 8(1):25–31, 1991.
[RW85]
- Sandra Rapps and Elaine Weyuker. Selecting software test data using
- IEEE Transactions on Software Engineering, data flow information.
- 11(4):367–375, April 1985.
- Emin G¨un Sirer and Brian N. Bershad. Using production grammars in
[SB99]
- In Proceedings of the 2nd Conference on Domain- software testing.
- Specific Languages (DSL '99), pages 1–14, Austin, Texas, October 1999.
- USENIX, ACM Press.

<!-- p.499 -->
- BIBLIOGRAPHY
[SBN+97]
- Stefan Savage, Michael Burrows, Greg Nelson, Patrick Sobalvarro, and
- Thomas Anderson.
- Eraser: A dynamic data race detector for multi- threaded programs. ACM Transactions on Computer Systems, 15(4):391–
- 411, 1997.
[SC96]
- Phil Stocks and David Carrington. A framework for specification-based testing. IEEE Transactions on Software Engineering, 22(11):777–793,
[SE04]
- David Saff and Michael D. Ernst. Mock object creation for test factoring.
- In Proceedings of the Workshop on Program Analysis for Software Tools and Engineering (PASTE '04), pages 49–51, Washington DC, 2004.
[SJLY00]
- Chris Sauer, D. Ross Jeffery, Lesley Land, and Philip Yetton. The ef- fectiveness of software development technical reviews: A behaviorally motivated program of research. IEEE Transactions on Software Engi- neering, 26(1):1–14, 2000.
[SS90]
- Mehmet Sahinoglu and Eugene Spafford. Sequential statistical proce- dure in mutation-based testing. In Proceedings of the 28th Annual Spring
- Reliability Seminar, pages 127–148, Boston, April 1990. Central New
- England Council of IEEE.
- Bjarne Steensgaard. Points-to analysis in almost linear time. In Proceed-
[Ste96]
- ings of the Symposium on Principles of Programming Languages, pages
- 32–41, 1996.
[Ste99]
- Arthur G. Stephenson. Mars climate orbiter: Mishap investigation board report. Technical report, NASA, November 1999.
[TFW93]
- Pascale Th´evenod-Fosse and H´el´ene Waeselynck. Statemate applied to statistical software testing. In Proceedings of the International Sympo- sium on Software Testing and Analysis (ISSTA), pages 99–109, Cam- bridge, MA, 1993.
[TRC93]
- Margaret C. Thompson, Debra J. Richardson, and Lori A. Clarke. An information flow model of fault detection. In Proceedings of the Interna- tional Symposium on Software Testing and Analysis (ISSTA), pages 182–
- 192, 1993.
- Edward R. Tufte. Envisioning Information. Graphic Press, Cheshire CT,
[Tuf90]
- Edward R. Tufte. Visual Explanations: Images and Quantities, Evidence
[Tuf97]
- and Narrative. Graphic Press, Cheshire CT, 1997.
- The Visual Display of Quantitative Information.
[Tuf01]
- Edward R. Tufte.
- Graphic Press, Cheshire CT, 2nd edition, 2001.
- Edward R. Tufte. Beautiful Evidence. Graphic Press, Cheshire CT, 2006.
[Tuf06]

<!-- p.500 -->
BIBLIOGRAPHY
[Uni00]
- United State Department of Health and Human Services. Standards for privacy of individually identifiable health information (regulations per- taining to entities by the Health Insurance Portability and Accountabil-
- Text and commentary available at http: ity Act of 1996 (HIPAA).
- //www.hhs.gov/ocr/hipaa/finalreg.html, Dec 2000.
[Uni04]
- United States Computer Emergency Response Team (CERT). libpng fails to properly check length of transparency chunk (tRNS) data. Vulnerabil- ity Note VU#388984, available at http://www.kb.cert.org/vuls/id/388984,
- November 2004.
[vBDZ89]
- Gregor von Bochman, Rachida Dssouli, and J. R. Zhao. Trace analysis for conformance and arbitration testing. IEEE Transactions on Software
- Engineering, 15(11):1347–1356, November 1989.
[vBP94]
- Gregor von Bochmann and Alexandre Petrenko. Protocol Testing: Re- view of Methods and Relevance for Software Testing. Technical Report
- IRO-923, Department d'Informatique et de Recherche Op´erationnelle,
- Universit´e de Montr´eal, 1994.
- Data Structures and Algorithm Analysis in Java.
[Wei07]
- Mark Allen Weiss.
- Addison-Wesley, Boston, 2nd edition, 2007.
[Wey98]
- Elaine J. Weyuker. Testing component-based software: A cautionary tale.
- IEEE Software, 15(5):54–59, September/October 1998.
[WHH80]
- Martin R. Woodward, David Hedley, and Michael A. Hennell. Experi- ence with path analysis and testing of programs. IEEE Transactions on
- Software Engineering, 6(3):278–286, May 1980.
[WO80]
- Elaine J. Weyuker and Thomas J. Ostrand. Theories of program testing and the the application of revealing subdomains. IEEE Transactions on
- Software Engineering, 6(3):236–246, May 1980.
[YT89]
- Michal Young and Richard N. Taylor. Rethinking the taxonomy of fault detection techniques. In Proceedings of the International Conference on
- Software Engineering (ICSE), pages 53–62, Pittsburgh, May 1989.
- Andreas Zeller. Why Programs Fail: A Guide to Systematic Debugging.
[Zel05]
- Morgan Kaufmann, San Francisco, 2005.

<!-- p.501 -->

## Index
A&T plan, 458
- assumed precondition, 194, 199 abstract classes, 277
- atomic blocks in Promela, 122 testing, 281
- atomic operation, 132 abstraction function, 58, 110
- atomic transaction abstraction in finite state models, 138
- serializability, 34 acceptance testing, 421–423
- automating analysis and test, 439 accessibility
- availability, 10, 44
W3C Web content accessibility guidelines, 426
- available expressions adaptive systems, 452
- data flow analysis, 85 adequacy fault-based, 319 of test suites, 151
- B¨uchi automaton, 125 algebraic laws
- backbone strategy, 410 for data model verification, 144
- Backus Naur Form (BNF), 257 alias, 94–96
- backward data flow analysis, 87 in data flow testing, 241
- basic block, 60 interprocedural analysis, 97
- coverage, 216 all definitions adequacy criterion, 240
- basic condition, 219, 251 all definitions coverage, 241
- coverage, 253 all DU pairs adequacy criterion, 239, 295
- basic condition adequacy criterion, 219 all DU pairs coverage, 239
- basic condition coverage, 219 all DU paths adequacy criterion, 240
- basis set of a graph, 228 all DU paths coverage, 240
- BDD, see ordered binary decision diagram (OBDD)
all-paths analysis, 85
- behavior models
Alloy finite state verification tool, 144
- extracting from execution, 365–369 alpha and beta test, 10, 423
- beta test, 10, 423 alpha test, 10
- bias alternate expression, alternate program
- in test case selection, 164 in fault-based testing, 315
- big bang testing, 408 analysis of dynamic memory use, 360–363
- binary decision diagram, see ordered binary decision analysis plan, 382–386
- diagram (OBDD)
AND-states
- black-box testing, 154, 161, 162 in statecharts, 286
- BNF, see Backus Naur Form any-path analysis, 85
- Boolean connective, 251
API (application program interface), 413
- Boolean expression, 251 architectural design, 6
- bottom-up integration testing, 410 impact on static analysis and test, 40
- boundary condition grammar-based criterion, 262 argument
- boundary interior criterion, 223 in data flow analysis, 94
- boundary interior loop coverage, 250
Ariane 5 incident, 406
- boundary value testing, 185, 194 array
- boundary values, 172 in data flow analysis, 94, 236
- branch adequacy criterion, 217, 257 in data flow testing, 241
- branch and condition adequacy, 220 assembly testing, 413–415
- branch coverage, 217, 227 assertion
- simulated with mutation, 320 in symbolic execution, 105
- brute force test case generation, 167

<!-- p.502 -->
INDEX buffer overflow, 30, 50
- compositional reasoning, 108 build plan, 6, 408
- compound condition adequacy, 220 build-and-test cycle, 327
- compound condition coverage, 253 conclusion of inference rule, 109 concurrency, 277 call coverage, 229
- concurrency fault, 356 call graph, 63–65
- specifying properties, 24 analysis of Java throws clause, 65 concurrency control protocol, 35
Capability Maturity Model (CMM), 341
- condition testing, 219–222 capture and replay, 337
- conformance testing, 116, 130 catalog-based testing, 194–204
- conservative analysis, 20, 21, 91 category-partition testing, 180–188
- consistency checks category, 180, 181 internal and external, 377 error constraints, 186 consistent property constraints, 186 self-consistency, 17 regression test selection, 432 constraint cause-effect graphs, 253
- in decision tables, 253 certification testing
- context independence in SRET, 380 in interprocedural analysis, 97
CFG, see control flow graph
- context-sensitive analysis, 65, 96 characteristic function, 135
- contract, 413, 415 checklist, 37, 344–348
- as precondition, postcondition pair, 105 for Java source code, 346, 347 interface of component, 414 choice
- monitoring satisfactory completion, 400 in category partition, 180 of procedure as Hoare triple, 109 class
- control dependence graph, 80 reasoning about, 109 control flow graph, 59–63 classes of values, 180, 185, 194
- control flow testing, 212
Cleanroom process, 378, 399
- model-based, 257
CMM, see Capability Maturity Model
- regression testing, 429 code generation
- controllability, 329 from finite state models, 130 correctness, 43 cognitive burden and aids, 448–449
- and operating conditions, 45 collaboration diagram, 293
- correctness conjectures, 377 collective code ownership, 351
- cost combinatorial testing, 179
- depends on time between error and fault de- for polymorphism, 302 tection, 29, 376 combining techniques, 7
- estimating and controlling, 382 commercial off-the-shelf components (COTS), 414
- of faults, 49 in integration testing, 410 verification vs. development cost, 4 communication protocol, 246, 249
- cost-effectiveness comparing testing criteria, 230
- structuring quality process for, 40 comparison-based oracle, 332
- COTS, see commercial off-the-shelf components competent programmer hypothesis, 314
- counting residual faults, 322 compiler
- coupling effect hypothesis, 314 grammar-based testing, 257 critical dependence, 384 complete
- critical module, 412 state transition relation, 70 critical paths, 383 complete analysis, 21
- critical systems, 44 completeness
- cross-quality requirements, 6 structuring quality process for, 40
- CSP complex condition, 251
- basis of Spin guarded commands, 122 complex document structure
- cyclomatic complexity, 444 grammar-based testing, 257 cyclomatic testing, 228 component, 414
- component and assembly testing, 413–415 component-based system, 414 dangling pointer, 357 component-based testing, 405 data collection, 49

<!-- p.503 -->
- INDEX data dependence graph, 80
- state transition relation, 70 data flow (DF) regression test, 432
- development risk, 391 development testing data flow adequacy criterion, 239
- in SRET, 380 data flow analysis, 447
- diagnosability, 408 with arrays and pointers, 94, 236
- digraph, see directed graph data flow analysis algorithm, 82–84
- direct data dependence, 78 data flow equation, 83
- directed graph, 57 data flow graph
- distraction deriving test cases from, 257
- cognitive burden, 448 data flow model, 77
- distributed data flow testing
- specifying properties, 24 for object-oriented programs, 295
- distributed systems data model verification, 140–146
- finite state verification applicable to, 121 data race, 356
- divide and conquer, 35 data structure
- document object model (DOM), 415 in data flow testing, 241
- as a component interface contract, 415 reasoning about, 109
- documentation, 455 database
- documentation quality, 458 problem tracking, 11
- DOM, see document object model deadlock, 32, 356
- domain-specific language debugging, 449–451
- grammar-based testing, 257 decision structure, 251–255
- dominator, 80 decision table, 253
- double-checked locking idiom, 117, 130 defect
- driver, 408 repair cost predictor, 40
- DU pair, see definition-use pair defensive programming, 33
- DU path, see defintion-use path leads to unreachable code, 230
- dual definition
- of a directed graph, 68 in a data flow model, 77
- dynamic analysis, 355 in catalog-based testing, 194, 199
- dynamic binding, 277, 301–303 definition-clear path, 78
- dynamic memory allocation faults, 357 definition-use association, see definition-use pair
- dynamic memory analysis, 360–363 definition-use pair (DU pair), 77, 82, 236, 238
- dynamic method dispatch definition-use path (DU path), 238
- representation in call graph, 63 delocalization inspection techniques to deal with, 344 dependability, 10, 15, 43, 421
- egoless programming, 351 measures of, 10
- elementary condition, 219 vs. time-to-market, 40
- elementary items dependable, 16
- identifying, 194 dependence, 77
- embedded control system, 246 design
- encapsulation, 272 activities paired with verification, 3
- and test oracles, 300 architectural, 6
- modular reasoning, 109 feasibility study, 5
- entry and exit testing (procedure call testing), 229 test design vs. test execution, 5
- environment, 328 design for test, 35, 330, 375, 376, 389
- environmental needs, 460 risk-driven strategy, 419
- equivalent mutant, 319 system architecture and build plan, 408
- equivalent scenarios, 300 design pattern
- erroneous condition testing, 185, 194 vs. framework, 414
- error design rule
- off-by-one, 185 to simplify verification, 447
- error propagation, 236 design secret
- error values, 172 and modular reasoning, 109
- estimating population sizes, 322 desperate tester strategy, 410
- exception, 277, 308–309 deterministic, 24
- analysis in Java, 97

<!-- p.504 -->
INDEX
- as implicit control flow, 60, 309 static taint analysis, 92 forward data flow analysis, 85, 90 test cases for, 281 fossil code, 230 executing test cases, 327
- framework, 414 execution history priority schema, 436
- FSM, see finite state machine execution risk, 391
- function (mathematics vs. programs), 170 exhaustive testing, 20
- functional specification, 162 explicit model checking
- functional testing, 154, 161, 166 vs. symbolic model checking, 138 explicit requirement
- vs. implicit requirement, 43 garbage detector, 363 exploratory testing, 424
- gen set extensional representation, 134
- in data flow analysis, 85 external and internal qualities, 42
- varying, 92 extreme programming (XP), 351, 381, 401
- generating test cases, 327 generating test case specifications, 172 generating test data, 328–329 fail-fast, 30
- generics, 306–308 failure
- glass-box testing, see structural testing critical vs. noncritical, 44 global property, 420 fairness properties, 125
- graceful degradation, 45 false alarms, 129
- grammars fault
- deriving tests from, 257–265 analysis, 12 graphical user interface categorization, 49 specifying properties, 24 distribution, 391 guarded commands injection, 323 in Promela, 122 localization, 408 model, 314–316 halting problem, 18 propagation to failure, 212 hazards, 44 revealing priority schema, 436 hierarchical (compositional) reasoning, 108 seeding, 154, 314, 315 hierarchical interprocedural analysis, 97 fault-based testing, 154, 313
- HIPAA safeguards, 420 adequacy criterion, 156, 319
- Hoare triple, 108 of hardware, 323 in test oracle, 335 vs. functional testing, 163
- HTML feasibility study, 5, 46, 382
- DOM model, 415 feature-oriented integration strategy, 412
- HTTP, see Hypertext Transport Protocol features to be analyzed or tested, 460
- Hypertext Transport Protocol (HTTP), 35, 36 feedback, 36–37, 399, 408
- in the Cleanroom process, 378 feedback loop, 49
- immediate dominator, 80 finite models of software, 55
- implementation, 17 finite state machine (FSM), 65–73, 359
- implicit control flow, 60, 309 conformance testing, 130 implicit requirement, 43 correctness relations, 70 incident deriving test cases from, 246–250
- Apache 2 buffer overflow, 407 don't care transition, 250
- Apache 2.0.48 memory leak, 409 error transition, 250
- Ariane 5 failure, 406 model derived from class specification, 282 libPNG buffer overflow, 406 self transition, 250 loss of Mars Climate Orbiter, 407 finite state verification, 113, 360, 447
- incremental development
FLAVERS finite state verification tool, 139
- and scaffolding, 329 flow analysis, 359
- independent verification and validation (IV&V), 400, vs. finite state verification, 113 flow-insensitive, 97
- independently testable feature (ITF), 170 formal specification
- indivisible action, 132 for symbolic execution, 356 inevitability forward, any-path analysis
- flow analysis, 90

<!-- p.505 -->
- INDEX infeasibility
- kill set identifying infeasible paths with symbolic ex-
- in data flow analysis, 85 ecution, 102 varying, 92 infeasible path, 105 problem in test coverage, 230–232, 243
- lattice, 93 unsatisfiable test obligations, 156
- LCSAJ, see linear code sequence and jump inference rule, 109
- libPNG buffer overflow incident, 406 information clutter
- linear code sequence and jump (LCSAJ), 60, 227 cognitive burden, 448
- lines of code information hiding
- static metric, 443 and modular reasoning, 109
- live mutants, 319 inheritance, 272
- live variables in object-oriented testing, 303–306
- data flow analysis, 85 representation in call graph, 63
- liveness properties, 125 testing inherited and overridden methods, 281
- LOC inspection, 37, 341
- source lines of code, 443 benefits and bottlenecks, 46
- lock, 356 inspection process, 344
- lockset analysis, 363–365 inspector, 297
- loop boundary adequacy criterion, 227 inspector/modifiers, 297
- loop invariant, 105 instruction reordering, 132
- lost update problem, 132 integration faults taxonomy, 407
- may immediately precede (MIP) relation, 139 integration strategies
- MC/DC, see modified condition/decision coverage feature-oriented, 412
- Mealy machine, 65 integration testing, 405
- mean time between failures (MTBF), 10, 44, 378 for object-oriented programs, 286–293
- memory strategies, 408–412
- analysis, 360–363 intensional model, 134–138
- fault, 357, 360 interclass structural testing, 297
- leak, 357, 360, 409 interclass testing, 286–293
- metrics, 389 interface contract of component, 414
- MIP, see may immediately precede relation interface specification, 413, 415
- missing code fault, 163 internal and external qualities, 42
- missing path faults, 215 interpreter
- misspelled variable, 90 grammar-based testing, 257
- mock, 330 interprocedural control flow (call graph), 63
- model, 55 interprocedural data flow analysis, 96
- correspondence, 129–134 intraclass structural testing, 295
- extraction, 129 intraclass testing, 281–286
- granularity, 131–134 intraprocedural control flow graph, 59
- important attributes of, 55 invariant, 358
- intensional, 134 assertion, 105
- refinement, 138–140 preserved in a loop, 106
- model checking, see finite state verification, 447 structural, 335
- model-based testing, 154, 171, 245
ISO/IEC 9126 standard
- regression test selection, 432 quality metrics, 445
- modified condition/decision coverage (MC/DC), 221, items to be verified, 458
ITF, see independently testable feature
- required by RTCA/DO-178B standard, 222, 379
IV&V, see independent verification and validation
- modifier, 297 modular specifications and reasoning, 109
Java inspection checklist, 346, 347
- module and unit testing, 405
JUnit, 330, 331
- monitoring and planning, 41 monitoring the quality process, 389–394
- MTBF, see mean time between failures kill, 78 in data flow analysis, 82
- multiple condition coverage, 220 mutation analysis, 319
- mutant, 315

<!-- p.506 -->
INDEX mutation analysis, 315–324
- path coverage, 222 vs. structural testing, 320 path testing, 222–228 mutation operator, 315, 316, 318
- and data interactions, 236 peer review, 401 performance, 419 necessary condition, 22
- Perl nightly build-and-test cycle, 327, 420
- taint mode, 91 node adequacy criterion, 257
- personnel risk, 386, 390 nondeterministic, 24
- pessimistic inaccuracy, 20, 21 nonfunctional properties
- plan, 41 in component interface contract, 415 analysis and test plan, 8 nonlinearity, 4
- analysis and test plan document, 458–460 nonlocality
- monitoring, 8 cognitive burden, 448 relation to strategy, 379 normal conditions
- selecting analysis and test tools, 441 selected in catalog-based testing, 194 test and analysis, 382 planning and monitoring, 41
OBDD, see ordered binary decision diagram
- sandwich integration strategy, 412 object reference
- planning tools, 441–443 in data flow analysis, 94 point release, 11 object-oriented method dispatch
- pointer representation in call graph, 63 in data flow analysis, 94, 236 object-oriented software
- in data flow testing, 241 issues in testing, 272 pointer arithmetic orthogonal approach to testing, 280 in data flow analysis, 94 testing, 271 polymorphism, 277, 301–303 observability, 36, 329, 408
- post-dominator, 81
OCL
- postcondition, 105, 358 assertions about data models, 140 in catalog-based testing, 194, 199
ODC, see orthogonal defect classification
- in test oracle, 335 operation
- of state transition, 249 in catalog-based testing, 194 powerset lattice, 93 operational profile, 422
- pre-dominator, 81 in SRET, 380 precondition, 105, 358 optimistic inaccuracy, 20, 21
- in catalog-based testing, 194, 197
OR-state
- in test oracle, 335 in statechart, 284 of state transition, 249 oracle, 8, 328, 332–338
- predicate, 251 for object-oriented programs, 298–301 from finite state machine, 249 premise of inference rule, 109 ordered binary decision diagram (OBDD), 135
- preserving an invariant, 106 orthogonal defect classification (ODC), 392
- principles of test and analysis, 29 outsourcing, 401
- prioritization overall quality, 458
- of regression test cases, 434–436 probabilistic grammar-based criteria, 265 problem tracking database, 11 pair programming, 351, 381, 401
- procedure call testing, 229–230 pairwise combination testing, 188–194
- procedure entry and exit testing, 229 parameter characteristic, 180, 181
- process parameterized type, 306–308
- improvement, 12, 49, 394–399 partial functionality, 45
- management, 441 partial oracle, 333
- monitoring, 389–394 partial order reduction, 134, 138
- visibility, 36, 41, 383, 389 partition, 35–36
- process qualities categories into choices, 180, 185 vs. product qualities, 42 partition testing, 162–167
- production coverage criterion, 262 patch level, 11 patch level release, 11
- program path adequacy criterion, 222
- generation, 130

<!-- p.507 -->
- INDEX generic term for artifact under test, 161
- responsibilities verifier, 447
- allocating, 50 program analysis, 355
- restriction, 33–35 program dependence
- retest all, 427 graph representation of, 80
- reuse program location
- unreachable code in, 230 in fault-based testing, 315
- review
Promela (Spin input language), 121, 122, 129
- phase in inspection, 344 test case generation, 329
- risk propagation from fault to failure, 212
- generic to process management, 390 protocol, 246, 249
- planning, 386–389 proxy measure, 41
- specific to quality management, 391 test coverage, 156
- robustness, 45 root cause analysis (RCA), 37, 49, 394
- RTCA/DO-178B standard, 379 quality
- run-time support for testing, 327 cross-quality requirements, 6 goal, 42 manager, 382
- safe plan, 8, 376, 458
- analysis, 21 process, 39, 376–377
- safety, 44, 45, 420 team, 399–402
- properties, 125 quantifier
- property of system and environment, 420 in assertions, 337
- specification, 45 sandwich or backbone, 410 scaffolding, 8, 328–332, 408 race condition, 32, 117, 132
- generic vs. specific, 330 random testing, 162
- scalability
RCA, see root cause analysis
- of finite state verification techniques, 114 reaching definition, 82
- scenarios, 415 data flow equation, 83
- schedule risk, 386, 390 reading techniques in inspection, 344
- schedule visibility, 36 redundancy, 32–33
- scripting rule reference
- grammar-based testing, 257 in data flow analysis, 94
- SDL, 246 refining finite state models, 138–140
- security, 420 region
- finite state verification applicable to, 121 in control flow analysis, 59
- security hazard regression test, 11, 418, 427–436
- preventing with Perl taint mode, 91 prioritization, 434–436
- seeded faults, 154, 314, 315 selection, 428–434
- selection regular expressions
- of test cases, 151 deriving tests from, 257–265
- selective regression test execution, 434–436 relational algebra, 144
- self-monitoring and adaptive systems, 452 for data model verification, 140
- semantic constraints release
- in category-partition method, 180, 186 point release vs. patch, 11
- sensitivity, 29–32 reliability, 10, 44, 45, 419
- sensitivity testing, 422 report, 462–465
- sequence diagram, 293 representative value classes, 171
- sequencing properties, 125 representative values, 180, 185
- serializability, 34 requirement
- severity levels engineering, 420
- in fault classification, 392, 397 implicit vs. explicit, 43
- short-circuit evaluation, 221 risk, 391 specification, 16, 162
- Simple Mail Transport Protocol (SMTP), 36 simple transition coverage, 286 residual faults statistical estimation, 322
- single state path coverage, 250 resources and responsibilities, 460
- single transition path coverage, 250

<!-- p.508 -->
INDEX singularity in input space, 164
- strong mutation, 321
SMTP, see Simple Mail Transport Protocol
- structural integration test strategy, 410 structural invariant, 110, 335 software reliability engineered testing (SRET), 380,
- structural priority schema, 436 sound
- structural testing, 154, 211 of classes, 293–298 analysis, 21 vs. functional testing, 161, 163 special value testing, 164
- vs. mutation analysis, 320 specification, 17
- stub, 329, 408 as precondition and postcondition assertions, subsumes, 157 sufficient condition, 22, 23 correctness relative to, 44 summary information in symbolic execution, 104 decomposing for category-partition testing, 180, superstate in statechart, 284 requirement, 16 suspend and resume criteria, 460 specification-based testing, 154, 161, 166
- symbolic execution, 101, 356–359 regression test selection, 432 vs. finite state verification, 113
Spin finite state verification tool, 121
- symbolic model checking, 134, 135, 138 spiral process
- symbolic testing, 358–359 in SRET approach, 380 symbolic values spiral process model, 376
- for variables in symbolic execution, 106 spurious reports
- synchronized block (in Java), 356 in finite state verification, 138 syntax
SQL
- grammar-based testing, 257 as a component interface contract, 415 system integration, 408
SRET, see software reliability engineered testing
- system testing, 418–421 state transition table
- systematic test case generation, 167 representation of finite state machine, 70 state diagram, see statechart state space, 58
- taint mode in Perl, 91 state space exploration, 116–134
- tasks and schedule, 460 state space explosion problem, 126
- technology risk, 386, 390 state transition diagram
- template, 306–308 representation of finite state machine, 70 temporal logic, 125 state transition table
- TERk coverage, 227 representation of finite state machine, 69 test state-based intraclass testing, 281
- adequacy criterion, 153 state-based testing
- deliverable, 460 object state, 282 driver, 329 state-dependent behavior, 272
- execution, 48, 153 statechart, 246, 282
- harness, 329 of object behavior, 284 input, 152 stateless component interfaces, 35
- obligation, 153, 154 statement adequacy criterion, 215
- oracle, 332–338 statement coverage, 156, 215, 227
- pass/fail criterion, 152 simulated with mutation, 320 plan, 382–386 static analysis, 48, 341, 355
- scenarios, 415 automation, 445–448 specification, 153 static metrics, 443–445
- strategy document, 458 statistical approximation, 45
- test case, 153 statistical estimation of population sizes, 322
- maintenance, 427 statistical mutation analysis, 321
- test case specification, 172 statistical testing, 378, 421
- document, 462 vs. systematic testing, 422 generating, 180, 186 strategy, 41, 377–381
- test coverage document, 458 as proxy measure for thoroughness, 156 relation to plan, 379 test design stress testing, 420
- early, 48

<!-- p.509 -->
- INDEX specification document, 460–462
- validation, 15, 17 test first
- acceptance testing as, 418 vs. verification, 7 in XP, 381, 401
- variable testability
- in catalog-based testing, 194 design for, 330, 375, 376, 389
- initialization analysis, 87 testing history, 304
- verification, 16 testing team, 400
- of self-consistency and well-formedness, 17 theorem prover, 447, 448
- purpose of functional testing, 162 in symbolic execution, 107
- system testing as, 418 thread, 116
- vs. validation, 7 dynamic analysis of locks, 363–365
- verification and validation (V&V), 6 testing, 412
- version control, 449 throws clause check, 65, 97
- visibility, 36, 41, 383, 389 time-to-market vs. dependability, 40
- W3C Web content accessibility guidelines, 426 timeliness
- waterfall process model, 376 structuring quality process for, 40
- WCAG top-down and bottom-up testing, 410
- W3C Web content accessibility guidelines, 426 trade-offs
- weak mutation analysis, 321 among goals, 42
- weakening a predicate, 104 transition coverage, 249
- well-formedness and self-consistency, 17 transition table
- white-box testing, see structural testing representation of finite state machine, 69 type checking, 33, 447
- XML as a component interface contract, 415
UML
- DOM model, 415 data models, 140
- XML schema sequence and collaboration diagrams, 293
- grammar-based testing, 262 statechart, 284
- XP, see extreme programming undecidability, 18, 113 undecidability and unsatisfiable test obligations, 156 unit work assignment, 170 unit and integration test suites unsuitable for system testing, 418 unit testing for object-oriented programs, 282–286 unreachable code, 230 usability, 423–425 specifying and verifying properties, 24 usability testing, 6 assigned to separate team, 460 usage profile, 44, 378 use in a data flow model, 77 use/include relation, 286 useful distinct from dependable, 16 useful mutant, 316 usefulness, 43, 418 useless definition, 90 user stories, 381
V model, 17, 376, 405
V&V, see verification and validation valid mutant, 316 validated precondition, 194, 197, 199

<!-- p.510 -->
INDEX

<!-- p.511 -->

## Solutions to Exercises

#### Chapter 1
One can imagine some advantages for "just-in-time" test design. For example, it may be easier to design test cases for which oracles and other test scaffolding are easy to construct. It will place a great deal of test design at the end of a development cycle, where it slows product delivery and places tremendous pressure on test designers to rush and short-cut their work. Overall, it is likely to be a disaster for project schedule, or quality, or both.
The feasibility study estimates the complexity of the project and its impact on resources and scheduling. Quality requirements have a conceivable impact on the project complexity, the required effort and the overall schedule. Ignoring or badly estimating quality requirements may increase the estimation of errors, and cause losing the contract, in case of large overestimation of resources needed for quality (which is rarely the case), or, more often, economical losses, in case of underestimation of resources for quality. The experience of the quality manager can reduce the estimation error of quality resources and thus the risks of contract or economical losses.
A test case is designed (and inspected) once, but it is likely to be executed many times. Scaffolding, likewise, is used each time the tests are re-executed. Since reinspection is much more expensive than re-executing test cases, it is likely that tests will be re-executed much more often than inspection is repeated.
Prototyping in the spiral model is a risk assessment activity, and measurement and evaluation are vital parts of risk assessment. Designing components or subsystems for incremental measurement and evaluation, with a build plan that permits assessment of each major risk in turn, will (often, but not always) also result in a build plan and major interfaces that support testing each major subsystem at its interfaces. This complementarity can break down, and even become a conflict, when the risks to be resolved are diffused across many parts of the system. For example, a turn of the spiral devoted to assessing performance issues may not help at all in establishing interfaces and build order suitable for testing functional correctness.

<!-- p.512 -->
Solutions to Exercises
- Consider an off-peak period during which about 10 customers are engaged in a download; they must be arriving at a rate around 1 per six minutes. A single 3-minute outage will cause about 10 customers to have to restart a download, and there is about a
50% chance that another arriving customer will be unable to connect. In a given week, approximately 21 customers experience a failure.
- If we double availability without changing mean time between failures, then we can expect in the same period a single 1.5 minute outage — forcing the same 10 customers to restart the download but reducing the likelihood of inconveniencing an arriving customer. If we double MTBF without changing availability, then we should expect a single 6-minute outage about once a week. On average we will interrupt those 10 downloads only once a week instead of twice, while on average one arriving customer will be unable to connect. In a given week, approximately 11 customers experience a failure. Clearly, under these assumptions it is better to improve MTBF and sacrifice availability.
- Does the situation change if we assume 150 customers are connected when each failure occurs? Now about 2.5 customers arrive each minute, so two 3-minute downtime per week causes approximately 315 customers to experience failure.
- One 6minute outage causes 180 customers to experience failure, while two 1.5 minute outages cause 307 customers to experience failure. The heavier the load, the more the advantage of improving MTBF at the expense of availability.
- One can easily imagine scenarios in which availability is more important. The key here is that the transactions — 60 minute downloads — are very long. If the transactions are short relative to the down-time, availability will become more important and
MTBF less.
- In-store use of the software may differ markedly from using a Web interface at home or in the office. For example, in an in-store environment, one may be less likely to begin a session, take a lunch break, and then finish the session an hour later. It is even less likely that use by store personnel is an accurate model of use by actual customers. Reliability estimates based on this beta testing experience could therefore be misleading.
- For a more accurate usage profile, there is simply no replacement for observation of the software in its target environment. This might be obtained, for example, by a second beta release for home use by a small number of users, prior to public release.
But since this small sample is likely to be at least partly self-selected, even it may not perfectly reflect use by a wider customer base. Considering that even the "real"
customer base can shift or change behavior over time, Chipmunk may never be able to obtain a stable and accurate usage profile.
- If Chipmunk developers anticipate some particular differences between observed use and likely use by the target audience, and if sufficient information about observed use and failures can be gathered during beta test, Chipmunk may be able to adjust reliability estimates by weighting behavior under different circumstances. For example, if purchasing on corporate accounts is expected to be more common in the public release than in the in-store beta test period, then use involving corporate accounts may be weighted more heavily in calculating reliability during beta test. One may likewise

<!-- p.513 --> factors in uncertainty, experimenting with several different weighting schemes to determine whether reliability would be acceptable under each of several plausible usage patterns.
The quality manager can offer several arguments in favor of storing complete test data and producing good test documentation.
The main motivation stems from regression testing: test cases are used not only during development, but also after delivery to test new releases. Test cases must be maintained to adapt to changes in the program and in its specifications. Storing only the essential information for automatically re-executing test cases during development may be enough to reduce the test re-execution effort during development, if the size of the project is small enough to allow single test designers to manage test cases without complete documentation, but is insufficient during regression testing, since test cases must be adapted and modified in a long time frame and will be soon impossible to recall motivations and structure of the test suites.
Complete test documentation may also be useful for reusing test cases across different projects. Test reuse may be cost effective especially for large system test suites deigned for general requirements. For example, many financial applications share several general requirements that may call for test reuse.
Finally, complete test documentation may turn useful in case of legal problems with the use of the software, to demonstrate the quality of the test executed before releasing the product. Thorough test documentation is the first requirements of many certification agencies, but may be of general use for any legal dispute.

#### Chapter 2
The requirement is not verifiable because it is expressed referring to a subjective sensation ("annoy"), which cannot be measured without referring to actual users.
A simple way to turn the requirement into a verifiable one would be to bind the overall start-up time to a value small enough to avoid users to get annoyed (e.g., 5 seconds). Unfortunately, an upper bound too small may be impossible to satisfy without violating technology and budget constraints, while an upper bound too high may violate the initial requirement.
A better way of formulating the requirement in a verifiable (and satisfiable) way would be to require (1) the identification of a minimum set of functionalities that can be initialized within a short upper bound (e.g., 5 seconds), and that can allow users to start working in quick-mode while to operating is still completing the start-up, and (2)
a set of functions that inform the users about the status of the start-up and the time still needed for the system to be operating in quick- and full-mode.
An SL function F is connected to the diagram with a set IF of input and a set
OF of output flows. A diagrams D that substitute a function F is also connected to the original diagram with a set ID of input and a set OD of output flows. Since input and output flows represent data flow between program transformations, we expect some

<!-- p.513 -->

<!-- p.514 -->
Solutions to Exercises consistency between the flows entering and exiting corresponding elements, function
F and diagram D in this case.
- A simple self-consistency check could verify that all flows entering (exiting) F enter (exit) also D and vice versa, i.e., for each flow fI in IF thee exists a flow dI in DI with the same label of fI and vice versa, and similarly for for Of and OI.
- A more sophisticated self check could admit some refinement between F and D, i.e., it would require that all flows in FI find a flow in DI with the same label, and that all flows in FO find a flow in DO with the same label, but not vice-versa, i.e., the diagram D corresponds to F, but can consume/produce additional data.
- Target times for reminders (e.g., 15 minutes before a meeting, 2 days before a project due-date) might be settable by the user, and/or default target values might be set by the human factors team or a requirements specialist. Additionally, some level of acceptable precision should be set — for example, if the target time is 15 minutes before an event, is 14 minutes acceptable? 22 minutes? When the window of acceptable times is set, we have a testable dependability property in place of the usefulness property.
- Coarse grain locking is farthest out on the "simplified properties" axis. It has little optimistic or pessimistic inaccuracy because it is very simple to check (although it is common for programmers to omit locks because they simply did not anticipate multi-threading problems).
- The static check for serializability, without imposing a concurrency control protocol, can be viewed in two ways. If we consider that it is really a check for serializability, then it is at the extreme (no simplification) of the "simplified properties" axis, but it has a great deal of pessimistic inaccuracy. On the other hand, in most cases such a static check will accept programs that obey certain simple syntactic rules, and if those rules are made explicit for the programmer to follow,then we again minimize pessimistic inaccuracy by moving further out on the "simplified properties" axis — but not as far as simple coarse-grain locking. Imposing a particular concurrency control protocol, such as two-phase locking, is identical to this latter possibility: No optimistic inaccuracy, little or no pessimistic inaccuracy, and considerable loss of generality (but less than requiring coarse-grain locking, which can be thought of as the simplest and worst concurrency control protocol).
- None of the approaches considered above have any optimistic inaccuracy: If they verify serializable access, we can count on it. Constructing a serializability graph at run-time, on the other hand, is a "perfect" verification only for that particular execution. We might observe thousands or millions of serializable executions during testing, and yet under different execution conditions (e.g., in the user's environment) nonserializable executions might be frequent. Serializability graph testing does not involve property simplification nor pessimistic inaccuracy (it never rejects a serializable execution), but it has the usual optimistic inaccuracy of any method that depends on a finite number of test executions to predict the outcome of future executions.

<!-- p.515 -->
The property is a safety property, in fact it is expressed in a negative form ("not to exclude any test that may reveal a possible fault."), and indicates what cannot happen.

#### Chapter 3
1. Use of an externally readable format also for internal files, when possible. It is an application of the visibility and the sensitivity principles to program execution: it makes intermediate results easily observable (visibility), and allows to distinguish executions that differ only for the internal state represented in the internal files (sensitivity)
2. collect and analyze data about faults revealed and removed from the code. It is an application of the feedback principle, since the collected information can help tune the development and quality process.
3. separate test and debugging activities. It is an application of the partition principle.
4. distinguish test case design from execution. It is an application of the partition principle.
5. produce complete fault reports. It is an applications of the feedback and the visibility principles: reports can be analyzed for tuning the development and quality process (feedback), and allow to inspect the results of test execution (process visibility).
6. use information from test case design to improve requirements and design specifications. It is an application of the feedback principle.
7. provide interfaces for fully inspecting the internal state of a class. It is an application of the visibility principle to the program, since it increases the observability of the code.
Redundancy for fault tolerance is not an application of the redundancy principle.
The principle suggests redundant checks to increase the opportunities of reveal possible faults; redundancy for fault tolerance is a mechanism for increasing fault tolerance and as such is an integral part of the solution, and not a redundant aspect added to increase the probability of detecting fault during test and analysis.
Safety properties exclude the occurrence of critical failures. Such failures are not part of the software requirements and are thus excluded from correct implementations.
Safety properties are thus redundant with respect to requirements specifications.

<!-- p.516 -->
Solutions to Exercises
- Visibility can be applied to process in many intuitive ways by making progresses visible: analysis and test reports, complexity measures, progress reports are simple implementations of the visibility principle that, when applied, can simplify the management of the analysis and test process.

#### Chapter 4
- To be correct, software must behave correctly in all circumstances allowed by its specification. A single incorrect behavior makes the program incorrect, even if that incorrect behavior may never be observed in actual use. For example, suppose a transaction-logging subsystem of an automatic bank teller machine (ATM) works correctly only when each individual withdrawal is less than $5000 USD. It might be
100% reliable in its current environment, because withdrawals are normally limited to much less than $5000 USD, but it could still be incorrect if this limitation is not part of its specification. An implication is that reliability, being relative to use, is also subject to change when the way it is used changes. If a round of currency devaluation makes it necessary to permit individual withdrawals greater than $5000 USD, the previously reliable logging module could become unreliable.
- Reliability measured as the fraction of all packets correctly routed could differ from reliability measured as the fraction of total service time if the behavior of the router is sensitive to traffic, e.g., if it is more likely to drop or misroute packets during periods of heavy load.
- If I am downloading a very large file over a slow modem, I am likely to care more about mean time between failures (MTBF) than availability, particularly if the MTBF falls below the time required to complete the download. For example, availability is the same whether the internet service provider is down for one hour of the day (MTBF ≈
11.5 hours), 2.5 minutes of every hour (MTBF ≈28 minutes), or 2.5 seconds of every minute (MTBF ≈28 seconds).
- Since correctness is relative to a specification, a system can be correct but unsafe due to oversights in the specification. Requirements specification, including hazard analysis, plays an even more critical role in safety-critical software than in other kinds of software.
- It is often the case that a system can be made more safe by making it less reliable.
In general, this will be the case whenever the system has a "safe state" that is not functional. For example, if an automobile will not start, it is in a safe state. Suppose the automobile performs a self-check of brakes and steering, and will start only if the self-check is satisfactory. Moreover, the self-check itself is not perfect; sometimes a satisfactory result is not obtainable, even though the brakes and steering are fully functional. The car will then be safer, but it will be somewhat less reliable, because on

<!-- p.517 --> some occasions it will refuse to start when a car without the self-check functionality would have functioned satisfactorily.
Responses will vary among students, depending on the application domains with which they are familiar. Some possible answers would include:
- Medical devices: Software safety is paramount, and reliability requirements are very high. Cost and schedule are secondary.
- Productivity software on personal computers: All three factors are roughly in balance, or dependability may be marginally less critical than schedule.
We can easily refine this specification by giving a concrete time limit, e.g., we might decide that 0.1 seconds is fast enough to consider "instantaneous." However, some users might be quite satisfied with longer latencies, and the simple time bound may make the specification impossible to satisfy in some environments (e.g., over a heavily loaded trans-Atlantic network link). At the same time, while truly instantaneous transmission would guarantee display of messages in the same order they are sent, an implementation that satisfies the latency specification of 0.1 seconds could display nearly-simultaneous messages out of order, and might even jumble portions of near-simultaneous messages on the screen. Thus we may both want to relax the specification (for example by making the latency requirement depend on underlying network conditions) and further constrain it (for example by specifying that messages be displayed in some consistent order to all users).
Correctness properties refer to expected behavior, e.g., the expected results of formatting commands, such as boldface text as a result of a command that turns text to boldface.
Robustness properties refers to behaviors in unexpected conditions, e.g., specifications of the behavior of the wordprocessor when the file system is full, the memory is exhausted or the user recover from a system error that caused the wordprocessor to crash. We can for instance require the wordprocessor to revert to the last saved version of the open documents.
Safety properties are usually given as negative properties that forbid hazardous states. We can for example forbid modifications to files not opened in the session.

#### Chapter 5
Application of model compactness, predictiveness, semantic meaningfulness, and sufficient generality to approaches for modularizing models of programs could include the following:
Compactness: Compactness applies to any representation that must be constructed to use an individual "module" of the design. It is desirable that its size be proportional to the size of the module, and not proportional to the size of the system as

<!-- p.517 -->

<!-- p.518 -->
Solutions to Exercises
- a whole. For example, a context insensitive call graph is compact in this sense, but a context sensitive call graph is not.
Predictiveness: The requirement of predictiveness constrains the approaches we can
- use to attain compactness. For example, while a context insensitive call graph is more compact, it may be less predictive than a context sensitive call graph.
Semantic meaningfulness: Like predictiveness, semantic meaningfulness is in ten-
- sion with compactness. If an explanation involves details in several different modules, we will be able to produce it only by considering multiple modules in detail. Thus, to achieve semantic meaningfulness and compactness together, it is necessary to summarize in some way just the "interface behavior" of each mod- ule, and to form explanations from these summaries. Designing a truly modular form of analysis or testing inevitably involves adapting or inventing some form of module interface specifications or descriptions. For example, Java analysis of exceptions (enforcing the rule that each method declare the exceptions that it may raise or propagate) can proceed modularly because the only "external"
information needed to analyze any method is the list of exceptions that may be thrown by methods at the next level in the call hierarchy.
Sufficiently general: We may need to impose some constraints on systems to achieve
- compactness together with predictiveness and semantic meaningfulness, but the constraints should not rule out too many of the systems we wish to analyze.
- For example, constructing a call graph is made considerably easier if we impose some constraints on the way function pointers are used in C and C++. On the other hand, if we ruled out dynamic method invocation, our approach would not be sufficiently general for C++ and Java programs.
- The importance of a carefully defined model is primarily in the specification and design of an analysis technique, and only secondarily in its implementation. For example, it would be difficult to state clearly and unambiguously what the method overloading analysis should do without describing the call graph and class hierarchy.
These models may actually exist as data structures, to decouple the first part of the analysis from the second part. They would be no less important, though, if they were a purely mental tool and were never realized as data structures.
- If we consider only analysis of models directly to find program faults, it is hard to find a justification for distinguishing sequential control flow from other control flow in LCSAJs. However, LCSAJs are actually used to guide selection of tests. It is quite plausible that sequential control flow and other control flow differ with respect to difficulty of understanding and the likelihood that some program path will fail. In this sense, the distinction could be justifiable with respect to the predictiveness criterion.
- A simple bound on the number of basic blocks is that it cannot exceed the number of characters in the program (assuming a typical procedural or object-oriented programming language such as Java, C, C++, Perl, Python, etc.). It is difficult to obtain a tighter bound without introducing a much more complicated notion of program size.

<!-- p.519 -->
1. If we consider a directed graph as a representation of a relation, we can never have two distinct edges from one node to another, because a set cannot have duplicate elements.
2. The nodes in a directed graph represent the domain and codomain of a relation.
While we informally say that a relation is a set of ordered pairs, some careful definitions say that a relation is a domain set A, a codomain set B, and a set of ordered pairs (a,b) such that a ∈A and b ∈B. Some elements in the domain and codomain sets may not appear in any of the pairs. In this case, the "extra" nodes would not be connected by any edges. Thus we can say that the set of nodes is superfluous only if we limit ourselves to connected graphs, or equivalently that the set of nodes is not superfluous when the graph is disconnected.
We can still have an abstraction function from concrete states to model states, even if some of the model states are infeasible. There are two possible ways to define it. First, note that a function must map every element of the domain to an element of the codomain, but it does not require that every element of the codomain be accounted for. Therefore we could simply say that the domain of the abstraction function is the set of concrete program states that can really occur, and the infeasible states in the state machine model are not associated with any domain element. A second approach, which is usually more convenient, is to define the abstraction function from a larger domain set of "well-formed" program states to model states. The well-formed states include everything that fit the description of a concrete program state, regardless of whether it can actually occur in any program execution.
The number of basic blocks can exceed the number of program statements when individual program statements contain internal control flow. There are several cases in which this occurs in Java, C, and C++:
- Short-circuit evaluation of conditions. For example, the single expression
- ( a < 10 || b < 10 || c < 10 || d < 10 )
is broken into four different basic blocks, with the last test (d < 10) executed only if all three of the prior tests evaluate to False.
- Conditional expressions like a < 10 ? 20 : 30, which might be nested to any depth, e.g., a < 10 ? (b < 10 ? 30 : 20) : 10).
- Complex statements like the head of a for loop, which contains a loop initialization expression, a loop continuation test, and a loop increment expression, all of which appear in different basic blocks.

<!-- p.520 -->
Solutions to Exercises

#### Chapter 6
- 1. Dominance is a forward, all-paths flow problem. It is a forward analysis because we propagate values (dominators) forward to a node from its predecessors. It is an all-paths problem because m dominates n only if all paths from the root to n pass through m.
- Since the dominators of a node are other nodes, the tokens that we will propagate through the graph are nodes.
- All paths through node n pass through node n, i.e., each node n dominates itself.
- Using this fact, we will let the gen set of n be {n}. The kill sets will be empty.
- 2. For any non-root node n,
- \
- Dom(m))∪{n}
- Dom(n) = ( m∈pred(n)
- 3. Since it is an all-paths problem, and the flow equation therefore intersects sets of tokens propagated from predecessors, we must initialize Dom(n) to the set of all nodes. If we started with the empty set, as we would for an any-path problem, the algorithm might converge prematurely and omit some of the dominators.
- 4. A sample implementation is available from the authors.
- 5. This may be the trickiest part of the problem, although the solution is actually not difficult. The authors know of no reasonably simple way to define the immediate dominators relation directly using flow equations. However, it is simple to define the set of dominators that are themselves dominated by other dominators:
- [
- Indirect(n) =
- Dom(m) m∈Dom(n)
- The direct dominators can then be obtained simply by removing the indirect dominators from the set of all dominators:
- DirectDom(n) = Dom(n)\Indirect(n)
- Since inevitability is a backward analysis, we propagate values to a node from its successors. Since it is an all-paths analysis, we intersect sets of tokens. Thus:
- \
- Inev(n)
- =
- InevOut(m) m∈succ(n)
- (Inev(n)\kill(n))∪Gen(n)
- InevOut(n)
- =

<!-- p.521 -->
A local data flow analysis is sufficient to check compliance with the initialization rule for local variables in a method. Determining whether an object field is initialized before it is read, however, would require an inter-procedural analysis to determine the possible order of accesses, whether those accesses are through method calls or direct access to a public field.
We start by building the program cfg annotated with definitions and uses. The presence of the arrays dictKeys[] and dictValues[] requires some attention. In this program the two arrays, as well as the variable key are used, but never defined within the scope of the program, and can thus be considered constants when analyzing this program:
- char *binarySearch char *binarySearch( char *key, char *dictKeys[ ], char
- A
- *dictValues[ ], def = {} int dictSize) { use = {} int low = 0;
- B int high = dictSize - 1;
int mid;
def = {low, high} int comparison;
use = {}
- C while (high >= low) { def = {} use = {low, high}
- False
- True
- D
- L return 0;
- mid = (high + low) / 2;
}
- comparison = strcmp( dictKeys[mid], key ); def = {} def = {mid, comparison} use = {} use = {low, high, mid}
- E if (comparison < 0) { def = {} use = {comparison}
- False
- True
- G
- F else if ( comparison > 0 ) {
- F low = mid + 1;
def = {} def = {low} use = {comparison} use = {mid}
- True
- False
- H
- I else {
- high = mid - 1;
return dictValues[mid];
- def = {} def = {high} use = {mid} use = {mid}

<!-- p.522 -->
Solutions to Exercises
- The data dependence graph can be built straightforwardly by walking through the annotated cfg:
- A char *binarySearch( char *key, char *dictKeys[ ], char *dictValues[ ], int dictSize) { high int low = 0;
- B int high = dictSize - 1;
int mid;
int comparison;
low high low
- C while (high >= low) { mid
- D mid = (high + low) / 2;
comparison = strcmp( dictKeys[mid], key );
mid low comparison mid mid low
- E if (comparison < 0) { high comparison high
- F
- F low = mid + 1;
- G else if ( comparison > 0 ) {
- I high = mid - 1;
- H else { return dictValues[mid];
return 0;
- L
- }
- The self-loop on node D describes the data dependence of the second statement from the former one. The two isolated nodes (A and L) do not contain definitions nor uses relevant in the scope of the analysis.
- The control dependence is straightforward for all nodes, except node C, which depends from node E.

#### Chapter 7
- If a variable can be bound to more than one value, symbols are required to represent the value it had at a particular point in execution. For example, if we assign the value of x to y, and then change x, y still holds a representation o the previous value of x rather than its new value. If we never change x, then we never need to represent prior values.

<!-- p.523 -->
We can observe that the variables key and dictKeys[] are not changed in the program, and that the statement at line 27 is control dependent on the statement at line
17. Thus, if we demonstrate that the condition for traversing the sub-path from statement comparison = strcmp( dictKeys[mid], key ); to the return statement requires variable comparison be equal zero (i.e., dictKeys[mid] = key) and that variable mid does not change in the subpath, we demonstrated the property.
Let us start from the statement following comparison = strcmp( dictKeys[mid], key );
with with symbolic values M for variable mid and C for variable comparison, and let us symbolically execute the subpath that leads to the return statement.
The execution of the false branch of statement if (comparison < 0) returns the state
- mid = M
- ∧ comparison = C
- ∧ not(C < 0)
the execution of the false branch of statement if (comparison > 0) returns the state
- mid = M
- ∧ comparison = C
- ∧ not(C < 0)
- ∧ not(C > 0)
which simplifies to
- mid = M
- ∧ comparison = C
- ∧
- C = 0 which demonstrate that we can go from statement
- comparison = strcmp(dictKeys[mid],key);
to the return statement only when variable comparison = 0. It also shows that the value of variable mid does not change when walking through the subpath.
If we assume that strcmp returns 0 only when the two parameters are equal, we have demonstrated the property.
The while loop of the binary search program of Figure 7.1 contains 4 simple paths. Two of them reach return statements and thus terminate the execution of the loop. If we demonstrate that the remaining two paths reduce the number of iterations of the loop, we can compute an upper bound to the number of iterations through the loop.
To show that the two paths reduce the amount of iterations in the loop, we symbolically execute each of them. If we execute the two paths as illustrate in the chapter,

<!-- p.524 -->
Solutions to Exercises starting with symbolic values L and H for variables low and high, we obtain the following states for the two paths, respectively:
- low = L+H
- +1
- ∧ high = H mid = L+H
- ∧ and low = L high = ( L+H
- ∧
- 2 )−1 mid = L+H
- ∧
- We can thus conclude that each iteration of the loop either terminates (the two paths that lead to a return statement) or reduces the distance between the values of variables low and high by 1
- 2 (the paths executed symbolically).
- If we consider that the execution condition of the loop depends only from the relative values of variables low and high, we can conclude that the iterations of the loop will terminate when the value of variable low exceeds the value of high, and this happen after a number of iterations sufficient to eliminate the distance between two integer values iteratively dividing it by a factor of 2, i.e., log2(H −L).
- We can execute the path starting with symbolic values C, L, H and M for variables comparison, low, high and mid, respectively.
- The execution of the false branch of the first if statement leads to the symbolic state: low = L
- ∧ high = H
- ∧ mid = M
- ∧ comparison = C
- ∧ not(C < 0)
the execution of the false branch of the second if statement leads to the symbolic state:
- low = L
- ∧ high = H
- ∧ mid = M
- ∧ comparison = C
- ∧ not(C < 0)
- ∧ not(C > 0)
the false branch of the third if statement cannot be executed under these conditions, in fact the condition: comparison =C∧not(C < 0)∧not(C > 0) implies comparison =
0 and thus prevents the execution of the false branch, which is infeasible.

<!-- p.525 -->
The precondition must indicate that the array is not empty, as required by the specification. If we assume that initial value of setSize indicates the size of the array, we will have the term (setSize > 0).
We must also decide if to interpret the word set in a strict mathematical sense, i.e., without repeated elements, or not. In the first case, we must add the term:
- ∀i, j 0 ≤i < j < setSize : set[i]̸ = set[j]
The postcondition must indicate that the result is the index of the maximum value.
If we indicate the result with result, the condition can be expressed as:
- ∀i 0 ≤i < setSize : set[result] ≥set[j]
notice that the condition of non-empty set is required for the validity of the predicate. Notice also that in case of repeated elements, we do not indicate a privileged index as result.
This term can be expressed also as:
- ∀i 0 ≤i < setSize,i̸ = result : set[result] > set[j]
but in this case the condition holds only if the set does not contain repeated elements.
The condition should be completed asserting that the result belongs to the array:
0 ≤result < setSize
To avoid undesirable side effects, the postcondition should also state that the set is not changed by the method:
- ∀i 0 ≤i < setSize : set[i] > set'[i]

#### Chapter 8
The statements are consistent. A conservative or safe finite state verification technique really is tantamount to formal proof that a certain model has the verified property when it "succeeds" in the sense of finding no violations of the property. It is less powerful than formal verification, nonetheless, because the properties it can verify are more limited, the models it can verify those properties against are likewise more limited, and it may fail (often producing spurious error reports) in cases where a more expensive formal verification could have succeeded. In terms of Figure 2.2, page 19, such a technique has no optimistic inaccuracy, but it has greater pessimistic inaccuracy (but less cost) than theorem proving.

<!-- p.526 -->
Solutions to Exercises
- The OBDD for x ⇒y∨z is shown below with variable ordering x,y,z. x
- F
- T y
- F
- T z
- F
- T
- F
- T (a) The OBDD is larger when z is first in the variable ordering than when x or y is
- first. x z
- F
- T
- F
- T y y x x
- F
- T
- F
- T
- F
- T
- F
- T z y y
- F
- T
- F
- T
- F
- T
- F
- T
- F
- T
- Since x and y appear only together with commutative operations (logical and and or), there is no difference in shape between the OBDD in which x precedes y and the OBDD in which y precedes x; we can just swap variable labels in the OBDD diagram.
(b) In the expression
- (x∨y∨z)∧¬(x∧y∧z) the variables always appear together in the same combinations with commutative operators (logical and and logical or), so their ordering cannot matter.
- A safety property asserts that "nothing bad happens," while a liveness property asserts that "something good eventually happens." The real-time property ("within 30 seconds") creates a "bad" thing that can happen, in this case passage of 30 seconds before arrival of the elevator.
- For readers familiar with B¨uchi automata, a more formal and precise characterization follows the same outline but characterizes "good things" and "bad things" in terms of recognizing infinite strings. Violation of a safety property is recognized by

<!-- p.527 --> transition to a trap state (once the transition on the "bad thing" is made, no transition to an accepting state is possible). Violation of a liveness property corresponds to an infinite loop through a set of non-accepting states. Linear temporal logic (LTL) modelchecking tools, including Spin, typically construct and interpret B¨uchi automata, and violation of liveness properties are reported as "non-progress cycles."

#### Chapter 9
Transition coverage subsumes state coverage, under the (reasonable) assumption that all FSM states are reachable.
Path coverage subsumes transition coverage, under the slightly stronger (but still reasonable) assumption that all states are reachable on paths from the distinguished start state. (A model that violates this assumption is not very useful.)
Path coverage also subsumes state-pair coverage: At least one of the sub-paths from r to s must be covered. However, state-pair coverage does not subsume transition coverage, nor vice versa, as illustrated by the following simple example.3
- paths transitions state pairs states
For this FSM, each of the labeled states is reachable from all other labeled states, so there are 32 = 9 state pairs, including pairs like ⟨r,r⟩and ⟨s,s⟩. All of these state pairs can be covered with one looping path, so we can satisfy the state-pairs criterion with a test suite containing just one test case:
- {⟨t1,t3,t4,t1,t3⟩}
This test suite does not satisfy the transition coverage criterion, since transition t2 is not covered. Therefore state-pair coverage does not subsume transition coverage.
On the other hand, we can satisfy the transition coverage criterion with the following test suite containing just two test cases:
- {⟨t2,t4,t2⟩,⟨t1,t3⟩}
This second test suite does not cover several of the state-pairs, such as ⟨s,x⟩, ⟨x,x⟩, and ⟨x,r⟩. Therefore transition coverage does not subsume state-pair coverage.
We conclude that the subsumes hierarchy, for these criteria, is
3We are using notational conventions as in UML statecharts to mark the initial and final state as if starting and ending were special transitions, but they do not correspond to program inputs and so are not considered in the adequacy criterion.

<!-- p.527 -->

<!-- p.528 -->
Solutions to Exercises
- paths transitions
- State pairs states
- The feasibility of logical conditions is undecidable in general, as long as terms in our specification language are at least rich enough to describe integer arithmetic or something equivalent to it. Therefore we cannot escape the infeasibility problem even with adequacy criteria based on specifications.
- One might reasonably argue, however, that the practical impact of the infeasibility problem is smaller with logical specifications, because
- A well-crafted logical specification should be smaller and simpler than the pro- gram it specifies (though this is not always true in practice).
- A test obligation based on a specification is typically a fairly simple combination of parts of the specification, while the logical conditions under which a program element executes can be extremely complex.
- We cannot be certain that faults revealed by A are also revealed by B. In fact, as the question is stated, it is even possible that A also satisfies the stronger criterion C2, or an even stronger criterion C3. Even if we knew that A did not satisfy C2, it would not follow that all the faults revealed by A would also be revealed by B. A might be an exceptionally good test suite for reasons unrelated to the adequacy criterion, or we might just have been lucky.

#### Chapter 10
- This aspect of the XP does not contradict the assertion that test cases are a formalization of specifications. On the contrary, in XP the role of test cases as a form of requirements statement is explicit.
(a) The fault is revealed if q = 0 ∧a = 0; this will be true only if both a and b are
- zero. The probability of either being zero is 1 in 232. The probability of both being zero is the product of the individual probabilities, 1 in 232 × 232, or 1 in (b) When a is zero, q must be greater than or equal to zero; therefore the fault will be
- revealed whenever a = 0. The probability of a being zero in a randomly selected set of values is 1 in 232.

<!-- p.529 -->
- One potential breakdown is to separate the graphical interface, the textual interface, and the core functionality. It may be difficult to test core functionality apart from one of the interfaces, though. If core functionality is grouped with one of the interfaces, for practical reasons it is better to group it with the textual interface, keeping the graphical interface separate because of the greater expense of producing and initially executing test cases for the graphical interaction. (Capture and replay tools can automate re-execution of a test case involving graphical interaction, but manual operation is typically required the first time a test case involving graphical interaction is executed.)
The core functionality could be further divided into basic arithmetic functions and the memory functions (including with the memory functions checks that the arithmetic functions operate on the the correct values).

#### Chapter 11 (a) If parameter characteristics and value classes are given without constraints, the number of test case specifications is the product of the number of value classes in each category. For example, if the categories are A, B, and C, category A has
5 value classes, category B has 6, and category C has 3, then the number of test cases is 5×3×6.
(b) If only error and single clauses are used, we just treat value classes with those constraints separately from unconstrained value classes. The number of test case specifications is the sum of the error and single classes, plus the product of the numbers of unconstrained value classes in each category. For example, if again the categories are A, B, and C, and A has 5 values classes, 1 of which is an error class, B has 6, 1 of which is an error class and 1 of which is a single class, and
C has 3 classes, all unconstrained, then the number of test case specifications is (1+2+0)+(5−1)×(6−2)×3.
(c) First, we separate single and error choices from other parameters. Each single or error choice contributes exactly one test case (and we do not use them to cover other combinations).
For the remaining enumeration, we consider a set P of parameters (categories)
whose remaining choices may have if and if-property constraints. Let N be the number of parameters, and let n1 ...nN be the number of (non-error, non-single)
choices in each category P1 ...Pn.
Our approach is a simple recursive enumeration of possibilities, essentially similar to what we would use to generate a set of test case specifications. For each possible property, we need two flags: One to indicate if the property must be a constraint associated with one of the value choices (because it appears in an if-property constraint associated with another value choice) and another flag to indicate if the property has been indicated in a property constraint on a value

<!-- p.530 -->
Solutions to Exercises
- choice.4 We begin with an empty set of constraints, and add to it as we traverse a tree of possibilities:
- /** Count the number of test cases specifications
- * that would be generated from N categories, where
- * the value choices in each category may have
- * "property p" or "ifproperty p" constraints (but
- * with no "single" or "error" constraints.
- */ def enumerate( int i, constraints c ) is if i > N then
- /* Tuple is complete. Is it consistent? */ for each "must p" constraint in c do
- /* Consistent only if another value
- * had property p
- */ if "has p" not in c then return 0;
od;
- /* If all the "ifproperty p" constraints were matched
- * by "property p" constraints, then the case is ok.
- */ return 1;
fi;
- /* Still need to fill in choices for categories i..N.
- * For each choice in category i, we'll count the ways
- * to fill in categories i+1 .. N.
- */ count = 0;
for each choice v in P[i] do childConstraints = c;
for each [property p] constraint on v do add "has p" to childConstraints;
od;
for each [if p] constraint on v do add "must p" to childConstraints;
od;
count = count + enumerate ( i+1, childConstraints );
od;
return count;
end enumerate;
4Note that we cannot be certain of encountering the categories with property constraints before having to select among choices for another category with corresponding if-property choices. If we could (e.g., if we accepted only specifications with parameters that could be sorted so that no property is tested before it is set), then only one flag per property would be needed, and the enumerative algorithm could be somewhat faster.

<!-- p.531 -->
- No, pairwise coverage will never produce a larger test suite than category partition testing, provided properties, constraints, and single and error cases are treated the same in both approaches. Both approaches should generate the same number of error and single cases (though they may choose other values in the single and error test case specifications differently). For cases made up of normal (that is, not error or single) values, every test case specification that can be created by a pairwise combinatorial testing tool is also a combination of values that should be created by the category partition testing tool.
(a) The value V5 is not possible because it conflicts with V2. The value V6 is not possible because it conflicts with V3. After eliminating incompatible choices from category C3, there are no choices available.
(b) We should not treat erroneous values as candidates for completing a normal test case specification. The point of testing each pairing of normal values is to check for interactions between particularly pairs, and errror handling is likely to mask any such interaction.
(c) If we marked V7 as single because it is (or should be) treated as a special case, then the same argument applies as in part (b): The single value is a poor choice to complete a test case specification. If single has been specified simply to reduce the size of a generated test suite, then we might be willing to relax this rule.
One might also reasonably argue, though, that undisciplined use of single is a symptom of sloppy test design, and that it is therefore better to receive a warning about pairs that cannot be covered than to supporess that warning by overriding the single constraint.
- Acceptable answers can vary. A good answer should describe parameter characteristics, not concrete values. Note, for example, that in our sample solution, times of the outbound departure are classified by their relation to the inbound arrival, rather than being selected from a set of concrete times. The distinction between parameter values and parameter characteristics may be slight when parameters are orthogonal or nearly so, but becomes important when the specification describes relations among parameters.
Parameter: Arriving flight
Arriving flight code malformed
- [error]
not in database
- [error]
valid

<!-- p.532 -->
Solutions to Exercises
Originating airport code
- malformed
- [error] not in database
- [error] foreign city (relative to transfer airport)
domestic city (relative to transfer airport)
Scheduled departure time
- syntactically malformed
- [error] out of legal range
- [error] legal
Destination airport (transfer airport)
- malformed
- [error] not in database
- [error] valid city
- Note: we are using the destination aiport of the first flight as a base for calling other airports "domestic" or "foreign," so we don't classify the destination airport itself except as to being domestic or foreign.
Scheduled arrival time (t0)
- syntactically malformed
- [error] out of legal range
- [error] legal
Parameter: Departing flight
Departing flight code
- malformed
- [error] not in database
- [error] valid
Originating airport code
- malformed
- [error] not in database
- [error] differs from transfer airport
- [error] same as transfer airport
Scheduled departure time
- syntactically malformed
- [error] out of legal range
- [error] before arriving flight time (t0)
between t0 and t0 + DCT [if ICT-greater]
between DCT and t0 + ICT [if ICT-greater]
more than t0 + max(ICT,DCT)
equal to t0 + DCT equal to t0 + ICT

<!-- p.533 -->
Destination airport code malformed
- [error]
not in database
- [error]
foreign city (relative to transfer airport)
domestic city (relative to transfer airport)
Here "foreign" means the two cities (transfer airport and destination airport) have unequal zones, and "domestic" means they have the same zone.
Scheduled arrival time syntactically malformed
- [error]
out of legal range
- [error]
legal
Parameter: Airport connect time record
This parameter refers to the domestic and international connect time record corresponding to the transfer airport.
Domestic connect time (DCT)
not found
- [error]
invalid
- [error]
valid
International connect time (ICT)
not found
- [error]
invalid
- [error]
not allowed less than domestic
- [single]
same as domestic greater than domestic
- [property ICT-greater]
- As in the previous exercise, acceptable answers can vary. Function Airport
Connection Check involves two flights which are composed of two airports, a departing and an arrival time. Here we consider only the inputs used by the function. Other solutions may consider all the details.
- The specification refers to universal and connecting time.
New catalog entries
Time
[in/out]
- valid
[in]
- invalid
Step 1: Identify elementary items
Validated preconditions pre-1 arr fl.dest.code is valid pre-2 dep fl.orig.code is valid

<!-- p.534 -->
Solutions to Exercises
- Assumed preconditions pre-3 arr fl.arr time is a valid universal time pre-4 dep fl.dep time is a valid universal time
- Postconditions post-1 if arr fl.dest.code == dep fl.orig.code and [(arr fl.dest.zone == dep fl.orig.zone imply
- arr fl.arr time - dep fl.dep time ≥arr fl.dest.dom conn time) or (arr fl.dest.zone̸ = dep fl.orig.zone imply arr fl.arr time - dep fl.dep time ≥arr fl.dest.int conn time)], then val code == 0 post-2 if arr fl.arr.code is not in Airport DB, then val code == 10 post-3 if dep fl.dep.code is not in Airport DB, then val code == 10 post-4 if arr fl.arr.zone == dep fl.dep.zone and arr fl.arr time - dep fl.Dep time < arr fl.dest.dom conn time,
- then val code == 15 post-5 if arr fl.arr.zone̸ = dep fl.dep.zone and arr fl.arr time - dep fl.Dep time < arr fl.dest.int conn time,
- then val code == 15 post-6 if arr fl.arr.code̸ = dep fl.dep.code, then val code == 16 post-7 if other error, then val code == 20
- Variables var-1 arr flis a flight var-2 dep flis a flight var-3 val code is a validity code
- Definitions def-1 flight is a tuple ⟨fl id,orig,dest,dep time,arr time⟩ def-2 orig is an airport def-3 dest is an airport def-4 dep time is a universal time def-5 arr time is a universal time def-6 airport is a tuple ⟨code,zone,dom conn time,int conn time⟩ def-7 code is a string of three alphanumeric characters def-8 zone is a string or two alphanumeric characters def-9 dom conn time is a connecting time def-10 int conn time is a connecting time def-11 validity code can be {0, 10, 15, 16, 20}
- We do not consider flid (the flight identifier), since it is not used by the valid connection function.
- Operations none
Step 2: Derive a first set of test case specifications from preconditions, postconditions and definitions

<!-- p.535 -->
Validated preconditions
TC-pre-1.1 arr fl.dest.code: valid code
TC-pre-1.2 arr fl.dest.code: not valid code
TC-pre-2.1 dep fl.orig.code: valid code
TC-pre-2.2 dep fl.orig.code: not valid code
Assumed preconditions
- no test cases
Postconditions
TC-post-1.1 arr fl.dest.code == dep fl.orig.code and arr fl.dest.zone == dep fl.orig.zone and arr fl.arr time - dep fl.dep time ≥arr fl.dest.dom conn time
TC-post-1.2 arr fl.dest.code == dep fl.orig.code and arr fl.dest.zone̸ = dep fl.orig.zone and arr fl.arr time
- dep fl.dep time ≥arr fl.dest.int conn time
TC-post-1.3 arr fl.dest.code̸ = dep fl.orig.code
TC-post-1.4 arr fl.dest.code == dep fl.orig.code and arr fl.dest.zone == dep fl.orig.zone and arr fl.arr time - dep fl.dep time < arr fl.dest.dom conn time
TC-post-1.5 arr fl.dest.code == dep fl.orig.code and arr fl.dest.zone̸ = dep fl.orig.zone and arr fl.arr time
- dep fl.dep time < arr fl.dest.int conn time
TC-post-1.6 arr fl.arr.code̸ = dep fl.dep.code
TC-post-2.1 arr fl.arr.code not in Airport DB
TC-post-3.1 dep fl.dep.code not in Airport DB
TC-post-7.1 other error
We do not explicitly add redundant test cases
Definitions
- no test cases
STEP 3: Complete the test case specifications using catalogs
- We use the catalog from Table 11.7 augmented with entry time.
Boolean
- no test cases
Enumeration
- it applies to def-11 (validity code), but value outside the enumerated set does not apply, since validity code is only an output value and all other test cases are redundant
Range L...U
- no test cases
Numeric Constant C
- no test cases
Non-Numeric Constant C
- no test cases
Sequence
- no test cases
Scan with action on elements P
- no test cases

<!-- p.536 -->
Solutions to Exercises
- Time
TC-pre-3.1 arr fl.arr time: invalid time
TC-pre-4.1 dep fl.dep time: invalid time

#### Chapter 12
- The compound condition adequacy criterion and the modified condition adequacy criterion would both be satisfied by the following set of test cases:
- c != '\n' n < max size
- Test Case c = getc(yyin) != EOF
- (1)
- False
- (2)
- True
- False
- (3)
- True
- True
- False
- (4)
- True
- True
- True (a) The following set of test case specifications satisfies the MC/DC criterion for the
- statement. Underlined values indicate the values covered by each test case, i.e., the values that modify the decision outcome if changed.
- Room
- Open
- Close
- Bar
- Decision
- (1)
- True
- True
- False
- False
- True
- (2)
- True
- False
- True
- False
- True
- (3)
- True
- False
- False
- True
- True
- (4)
- False
- True
- False
- False
- False
- (5)
- True
- False
- False
- False
- False
- Notice that test case specification (4) requires a combination of values for terms
- Open, Close and Bar that produces a True result. We can chose combinations where only Close is True, or only Bar is True. Other combinations may be possi- ble when considering the expressions as Boolean combinations of uninterpreted terms, but are impossible when we consider the semantic interpretation of those terms (see next item).
(b) The compound condition coverage would require all 24 = 16 combinations of
- Boolean values, some of which are not compatible with the semantics of the terms occurring in the condition. In particular all combinations where more than one of the terms Open, Close and Bar is True are impossible, since parseAr- ray[pos] cannot be '}' and '{' and '|' at the same time.
- The number of test cases required to satisfy the modified condition/decision coverage criterion (MC/DC) can be calculated by induction on the number of elementary conditions.
- If there is only one element, then the minimum and maximum number of test cases required is 2, one evaluating to True and one evaluating to False.

<!-- p.537 -->
Suppose the predicate is E1 ∨E2 (or, in C notation, E1 || E2). Let N1 be the number of elementary conditions in E1, and let N2 be the number of elementary conditions in
E2. Assume (by the induction hypothesis) the number of test cases required to satisfy the modified condition coverage criterion for E1 alone is N1 + 1, and similarly N2 + 1 for E2. Let T1 be a test suite which would be adequate for the predicate E1 alone, and let T2 be a test suite which would be adequate for the predicate E2 alone, and let T1 and
T2 each be as small as possible, i.e., N1 +1 and N2 +1 test cases respectively. Now we will construct a satisfactory test suite T for E by combining T1 and T2.
At least one of the test cases in T1 causes E1 to evaluate to True, and at least one of the test cases in T1 causes E1 to evaluate to False; T2 likewise contains test cases that evaluate to True and False for E2, else it would not demonstrate the effect of the elementary conditions.
For each test case in T1, we construct a corresponding test case in T by combining it with a case from T2 that causes E2 evaluate to False. The overall truth value of E for each of these constructed test cases is the same as the value of E1 for the corresponding test case, and pairs of test cases in T1 that showed the effective of elementary condition e in E1 correspond to pairs of test cases that show the effectiveness of e in E. Note that we can always use the same test case from T2 to extend each of the cases in T1; we never have to extend some test case in more than one way. We similarly extend the test cases T2 for E, using some test case in T1 that causes E1 to evaluate to False.
The total number of test cases produced by extending cases in T1 and T2 is N1 +
N2 +2. However, note that one test case, which evaluates to False for both E1 and E2, has been introduced twice. Removing this redundant test case, the number of test cases required to satisfy modified condition coverage for E is N1 +N2 +1 = N +1.
Test cases for E1 ∧E2 can be constructed similarly, except that we extend T1 and T2 with partial truth-value assignments that evaluate to True rather than false.
- Splitting a single node n into a series of nodes and edges n1e1n2e2n3 ...nk adds k nodes and k edges to the graph, leaving the total e−n+2 unchanged. Therefore the cyclomatic complexity is the same whether the nodes are basic blocks or individual statements. This is intuitively consistent with the idea of using the cyclomatic number as a kind of "complexity" measure for program source code.
- The two call graph coverage criteria described in this chapter (procedure entry and exit testing and procedure call testing) are not ordered by the subsume relation.
Procedure entry and exit testing requires us to exercise all entry and exit points of the procedure, while procedure call testing requires us to exercise all entry points of the procedure in all the actual contexts in which the procedure is used. Let us consider a procedure P with two return statements R1 and R2, and suppose P is called from two different points within Q. Some test suites might exercise all entry points in all actual contexts without exercising all exit points (P is called from both places in Q, but always returns throuugh R1), thus satisfying procedure call testing, but not procedure entry and exit testing. Other test suites can exercise all entry and exit points of the procedure without calling the procedure in all contexts (all calls from the same point in Q, with some returning through R1 and some returning through R2), thus satisfying

<!-- p.538 -->
Solutions to Exercises procedure entry and exit testing, but not procedure call testing.
- Procedure call testing subsumes procedure entry and exit testing for programs that do not have multiple exit points, since exercising all entry points in all contexts, exercises all entry points and the only exit point.
- The MC/DC criterion will demand an infeasible test case when there is a basic condition that is always True or always False when evaluated in a larger conditional expression. In many cases, one might reasonably argue that such an expression ought to be simplified, omitting the useless part. However, reasonable defensive programming practices may also lead one to use conditions that should always evaluate to the same value. For example, we might be able to reason from program logic and from knowledge of the problem domain that a door is closed, and yet choose to test that it is closed before engaging a motor to move the vehicle, as defense against a future change elsewhere in the program or in its environment.

#### Chapter 13 (a) all p-use some c-use: A test suite T for a program P satisfies the all p-use some
- c-use adequacy criterion iff, for each (def, p-use) pair dpu of P, at least one test case in T exercises dpu, and for each set of (def, c-use) pairs dcu with the same definition as first element, at least one test case in T exercises dcu.
all c-use some p-use: A test suite T for a program P satisfies the all c-use some p-use adequacy criterion iff, for each (def, c-use) pair dcu of P, at least one test case in T exercises dcu, and for each set of (def, p-use) pairs dpu with the same definition as first element, at least one test case in T exercises dpu.
(b) The two criteria do not differ with respect to covering def-use pairs involving
- variables encoded, decoded, dptr*, digit high, or digit low, since for each defi- nition of those variables, there is at most one c-use and one p-use (see Table
- 13.2).
- Variable ok is used only in computational statements (c-uses), while variable c is used only in predicates (p-uses). Thus, the all-c-use some-p-use criterion will require the same elements as the all-def-use-pairs criterion with respect to ok, while the all-p-use, some-c-use criterion will permit fewer pairs to be covered.
- The converse holds for variable c, with the all-p-use, some-c-use criterion requir- ing all def-use pairs and the all-c-use, some-p-use criterion permitting smaller test suites.
- Variables eptr and *eptr are used in multiple computational statements and each is used in two predicates. The all c-uses some p-uses criterion requires covering all but one def-use pair for each of the two variables, since only one of the two p-uses must be covered. The all p-uses, some c-uses criterion requires covering

<!-- p.539 --> at least three pairs for each variable: the two pairs that include a p-use and at least one of the pairs that include a c-use.
- All p-use some c-use, all c-use some p-use, all DU pairs, all DU paths and all definitions are related in the following subsumption hierarchy.
- all DU paths all DU pairs all p-uses some c-uses
- all c-uses some p-uses all definitions
Both "all p-uses some c-uses" and "all c-uses some p-uses" criteria subsume "all definitions," because both criteria include at least one DU pair for each definition.
Strictly speaking, the subsume relation does not hold for definitions that do not belong to any DU pair. However, such definitions represent anomalous situations (usually faults) that can be easily identified and removed statically.
The "all p-uses some c-uses" and "all c-uses some p-uses" criteria select different subsets of DU pairs and thus neither subsumes the other, as shown in the former exercise.
The "all p-uses some c-uses" and "all c-uses some p-uses" criteria select subsets of
DU pairs, so they are subsumed by the The "all DU pairs" criterion, which covers all of them.
The "all DU paths" criterion covers all simple DU paths, and thus includes all DU pairs, but a test suite satisfying the "all DU pairs" criterion may not satisfy "all DU paths" when there is more than one simple path from a definition to a use.
- It would be too expensive to treat each element of the buf data structure as a separate variable for definitions and uses, so (as with most composite data structures)
we will treat it as a single object.
One approach would be to consider definitions and uses in terms of a logical
"value" consisting of pos and buf together, even though they are not grouped as a C language struct (the closest C equivalent of records or objects in other languages). It is clear that reading or writing either of these two physical variables is essentially a read or write of this logical value, e.g., setting pos to zero makes the effective content of buf

<!-- p.539 -->

<!-- p.540 -->
Solutions to Exercises be the empty string, even though no characters are changed. We would treat buf[pos++]
= inChar as both a use and a definition, since it is creating a new logical value from the old logical value. In this program, treating buf and pos together in this way for data flow testing will have the same effect as data flow testing with respect to pos alone.
- If we treat pos and buf as separate variables, the emit function is a use, and the statement buf[pos++] = inChar can be treated as both a use and a definition, or as a definition that does not "kill" (in the dataflow analysis sense) preceding definitions.

<!-- p.541 -->

#### Chapter 14
- Test cases for the FSM specification of Figure 14.2.
(a) Transition Coverage The test cases must collectively traverse each transition at least once. The following set of test cases satisfy the criterion (States numbers refer to Figure 14.2)
- TC-t1
- TC-t2
- TC-t3
- TC-t4
- TC-t5
- TC-t6 (b) Single State Path Coverage The test cases must collectively include each subpath that traverses states at most once in a path that is exercised. The following tree includes all subpaths that traverse different states at least once. A set of test cases that contains all subpaths from the root to the leaves of the tree satisfies the criterion.
- NO
- Maintenance
- Req. no warr.
- Req. Phone/web
- Maint
- Wait for
- Req. Maint/courier
- (no warranty) pick up
- Est. costs
- Pick up
- Repair
- Repair
- Wait for
- (maint.
- (maintenance acceptance station)
station)
accept
- Lack cmp reject unable to rep.
unable to rep.
- Invalid No.
- Repair compl.
- Repair
- Wait for
- Repair
- Wait for
- (maint.
- Maint
- Repair returning
- Repaired
- (regional component station)
- (no warranty)
- (main head) head)
- Pick up
- Lack cmp
- Succ. Rep.
- Cmp arroves
- Cmp arrives return
- Cmp arrives
- NO
- Succ. Rep.
Maintenance
- Wait for
- Repaired unable to rep.
component
- Repair
- Repair
- Repair
- NO
- (maint.
- (regional
- (main head)
- Maintenance station)
head)
- Repair
- Repaired
- (main head)
(c) Single transition path coverage must include each subpath that traverses transitions at most once. A subpath that traverses both transitions ⟨5,7⟩and ⟨7,5⟩ need not be included in a test suite satisfying single state path coverage, since it reaches the same states twice, but such a subpath must be included in a test suite satisfying single transition path coverage. One possible test case covering such a subpath is TC-t7:

<!-- p.542 -->
Solutions to Exercises
- TC-t7 (d) The Boundary Interior Loop Coverage criterion exercises each distinct loop of
- the state machine the minimum, an intermediate, and the maximum or a large number of times. This should include covering the loop ⟨5,7,5⟩an intermediate number of times, which can be accomplished with the test case TC-t8:
- TC-t8 (a) Assuming that implicit transitions are error transitions is equivalent to adding to
- each state of the FSM of Figure 14.2, page 248, the transitions not already exiting that state. Each added transition leads to the the same new error state. To satisfy the Transition Coverage criterion, we need to add a new test case for each new transition.
(b) If we assume that implicit transitions are self transitions, we can satisfy the Tran-
- sition Coverage criterion by extending test cases already in the suite with self transitions. With this approach, we do not need to add new test cases, since self transitions do not lead to a terminal error state, but leave the state unchanged.
(a) A sequence of inputs and observable actions for one version of the finite state
- machine should correspond to a sequence of inputs and observable actions for the other. State and transition labels may differ, but we can simply trace equivalent paths by considering the event sequence. This procedure should always work if both versions of the state machine are deterministic. If one or both versions are nondeterministic, a test case for one version may not map uniquely to a test case in the other, although there should be at least one corresponding test case.
(b) A test suite that exercises all transitions in a version of the test suite with fewer
- variables and more states will also cover all the transitions in the more compact state machine description with variables. The transformation in part (a) induces a mapping from states and transitions in the former model to states and transitions in the latter, more compact model, and this mapping is onto (surjective).
(c) If we map test cases the other direction, from the more compact state machine
- model to the machine in which more states are distinguished, a test suite that satisfies the transition coverage criterion for the former may be transformed to a test suite that does not satisfy the transition coverage criterion for the latter. For example, consider this test suite for the compact FSM:
- Case state-(input)-state ...
p –(f)– p –(a)– p –(c)– l –(a)– p –(c)– l –(f)– p –(e)– d
- Tc-1 p –(c)– l –(e)– d
- Tc-2
- Key: (f) = LF, (c) = CR, (e) = EOF, (a) = other character

<!-- p.543 -->
This test suite never makes a transition from state l to state d with empty = True, i.e., it never exercises a scenario in which the file does not end with a carriage return or line feed. The corresponding test suite for the original state machine would not satisfy the transition coverage criterion, because it would not exercise the transition from state w to state d.
(d) Combining FSM coverage with MC/DC will generate test suites that do not depend on the number of explicit states. For example, in the case of transition EOF from Gathering to Done, MC/DC requires covering both True and False outcome of predicate not empty, thus covering the cases represented with two transitions in the original FSM. For this simple machine, the same effect could be obtained with a test suite that covers branches; need and usefulness of more complex structural coverage criteria like MC/DC depends on the way extra variables are used in state transitions.

#### Chapter 15 (a) The transition coverage criterion for the Statechart of Table 15.1 can be satisfied by test suites with a single test case that traverses all transitions, for example:
- Display Mode full-graphics text-only limited-bandwidth
- Test Case TCX select model(M1)
deselect model()
select model(M2)
add component(S1,C1)
from workingConfiguration to workingConfiguration remove component(S1)
from workingConfiguration to workingConfiguration isLegalConfiguration()
add component(S2,C2)
from workingConfiguration to validConfiguration isLegalConfiguration()
add component(S1,C3)
from validConfiguration to validConfiguration remove component(S1)
from validConfiguration to validConfiguration add component(S3,C4)
from validConfiguration to workingConfiguration add component(S1,C5)
from workingConfiguration to validConfiguration remove component(S2)
from validConfiguration to workingConfiguration add component(S2,C6)
from workingConfiguration to validConfiguration deselect model()
select model(M2)
add component(S2,C2)
from workingConfiguration to validConfiguration isLegalConfiguration()
Notice that the structure of the test case depends on the test environment, which

<!-- p.544 -->
Solutions to Exercises
- determines whether a configuration is valid. The annotations indicate the as- sumptions for the selected case.
(b) The smaller test suite executes faster than the larger one, but the larger test suite
- provides additional information to localize faults, and reduces the likelihood of masking faults. A failure of the only test case indicates a fault somewhere in the code, while a failure of a simple test case, e.g., TCA of Table 15.1, indicates that the fault is probably located in one of the three methods called by the test case. Moreover, a failure of a method called in a specific state may be masked by following calls in the big test case.
(c) We can transform the test suite in Table 15.1 into a suite that satisfies the the
- simple transition coverage but not the the transition coverage criterion, by sub- stituting test case TCB with:
- Test Case TCB′ selectModel(M2)
addComponent(S1,C1)
addComponent(S2,C2)
removeComponent(S1)
isLegalConfiguration()
obtained from TCB by removing the first two calls to selectModel(M1) and dese- lectModel(). The new test suite covers all transitions covered by the test suite in
- Table 15.1, except for transition deselectModel() from workingConfiguration to noModelSelected, which was covered only by the initial calls of test case TCB.
- To cover "error" transitions, we need to add test cases that cover calls of methods deselectModel(), addComponent(), removeComponent() and isLegalConfiguration()
in state noModelSelected, and calls to method selectModel() in both states workingConfiguration and legalConfiguration, e.g. by adding the test cases:
- Test Case TCErr1
- Test Case TCErr2 addComponent(S1,C1)
removeComponent(S1)
- Test Case TCErr3
- Test Case TCErr4 isLegalConfiguration()
deSelectModel(M1)
- Test Case TCErr5
- Test Case TCErr6 selectModel(M1)
selectModel(M1)
selectModel(M2)
addComponent(S1,C1)
selectModel(M2)
- Since these test cases exercise "error" transitions, we expect that the executions will reach a final error state and stop. When considering the omitted transitions as
"self" transitions, they will not necessarily lead to a terminal state, and thus we need to complete the call with a sequence that leads to a terminal state. We can complete the set of test cases of Table 15.1 with the following cases:

<!-- p.545 -->
Test Case TCSel f1
- Test Case TCSel f2 addComponent(S1,C1)
removeComponent(S1)
selectModel(M1)
selectModel(M1)
addComponent(S2,C2)
addComponent(S1,C1)
isLegalConfiguration()
addComponent(S2,C2)
isLegalConfiguration()
Test
- Case
- Test Case TCSel f4
TCSel f3
- deSelectModel(M1) isLegalConfiguration()
selectModel(M1)
selectModel(M1)
addComponent(S1,C1)
addComponent(S1,C1)
addComponent(S2,C2)
addComponent(S2,C2)
isLegalConfiguration()
isLegalConfiguration()
Test Case TCErr5
- Test Case TCErr6 selectModel(M1)
selectModel(M1)
selectModel(M2)
addComponent(S1,C1)
addComponent(S1,C1)
selectModel(M2)
addComponent(S2,C2)
addComponent(S1,C1)
isLegalConfiguration()
addComponent(S2,C2)
isLegalConfiguration()
- Here we have an equivalent and non-equivalent scenario for each of the test cases in Table 15.1.

<!-- p.546 -->
Solutions to Exercises
- Test Case TC̸=
- Test Case TC=
- A
- A selectModel(M1)
selectModel(M1)
addComponent(S1,C1)
addComponent(S1,C1)
addComponent(S2,C2)
addComponent(S2,C2)
addComponent(S3,C3)
addComponent(S3,C3)
removeComponent(S3)
isLegalConfiguration()
isLegalConfiguration()
- Test Case TC̸=
- Test Case TC=
- B
- B selectModel(M1)
selectModel(M2)
addComponent(S1,C1)
addComponent(S2,C2)
addComponent(S2,C2)
isLegalConfiguration()
removeComponent(S1)
isLegalConfiguration()
- Test Case TC̸=
- Test Case TC=
- C
- C selectModel(M1)
selectModel(M1)
addComponent(S1,C2)
addComponent(S1,C1)
isLegalConfiguration()
addComponent(S1,C2)
removeComponent(S1)
isLegalConfiguration()
- Test Case TC̸=
- Test Case TC=
- D
- D selectModel(M1)
selectModel(M1)
addComponent(S1,C1)
addComponent(S1,C1)
addComponent(S2,C2)
isLegalConfiguration()
addComponent(S3,C3)
isLegalConfiguration()
- Test Case TC̸=
- Test Case TC=
- E
- E selectModel(M1)
selectModel(M1)
addComponent(S1,C1)
addComponent(S1,C1)
addComponent(S3,C3)
addComponent(S2,C2)
addComponent(S2,C4)
addComponent(S3,C3)
isLegalConfiguration()
removeComponent(S2)
isLegalConfiguration()
- If we are using the equivalent scenarios approach to test a hash table, among the properties that we will test is that, for distinct keys j and k, the state of the table does not depend on whether we first add j with value v and then k with value w, or first add k with value w and then j with value v. Although we might devise scenarios to check equivalence of behavior without making inspecting the abstract state, it is convenient to be able to write a pair of test cases like the following:

<!-- p.547 -->
Test Case order1
- Test Case order2
T1 = HTable.new()
- T1 = HTable.new()
T1.add("k1", "v")
- T1.add("k2", "w")
T1.add("k2", "w")
- T1.add("k1", "v")
The equivalence of the two scenarios could be established by calling an equal method that compares the canonical representation of T1 at the end of each test case.

#### Chapter 16
- Weak mutation "kills" a mutant when a difference between the state of the original and mutated program is detected, whether or not this difference would eventually show up in program output. Strong mutation succeeds in "killing" a mutation only when program output is different. Therefore, a test case that kills this mutant under weak mutation but not under strong mutation is one that causes some differences in internal state but eventually produces the same output as the original program.
In the example program, mutation of the first of three if statements has made it identical in effect to the third if statement. A test case that should return True from the third if statement, but instead returns True from the first if statement, will therefore kill the mutant under weak mutation but not under strong mutation. If s1 is "cat" and s2 is
"caat" we will obtain this outcome, because we cannot observe from the output that the program correctly judged that "cat" is within edit distance 1 of "caat" by incorrectly concluding that "cat" is transformed to "caat" by substituting one letter for another.
- Weak mutation kills a mutant when it detects inconsistencies in the program state. The corrupted state invalidates the execution that follows the corruption. To continue to execute safely, we would need to save a consistent state and resume the execution from it.
- Mutation analysis works with small syntactic differences, which mimic the effects of small design and implementation errors. The competent programmer hypothesis states that these are reasonably representative of actual faults found in programs.
Rejection of the competent programmer hypothesis would mean that these syntactic variants are not sufficiently similar to faults produced by programmers. The coupling effect hypothesis states that a test suite thorough enough to detect all or most of one set of faults is also thorough enough to detect all or most of another set of faults; in particular, a test suite thorough enough to detect all or most faults introduced by program mutation is also thorough enough to detect all or most real program faults introduced by programmers. Mutation analysis could still make sense to the extent that either of these two hypotheses held, or each held to some extent. If both were utterly false — if syntactic mutants were utterly unrepresentative of real faults, and effective detection of these unrepresentative faults indicated nothing about effective detection of real faults
— then the approach would be without merit.

<!-- p.548 -->
Solutions to Exercises
Invalid: Mutants that are not syntactically correct. For example, we can apply the
- operator sdl (statement deletion) to remove the declaration int pos = 0, making uses of of pos syntactically incorrect.
Valid but not useful: Mutants whose behavior differs in a large fraction of possible
- executions, so that they are killed almost immmediately even with very weak test suites. For example the mutant obtained by applying the operator aor (arith- metic operator replacement) to transform the statement pos++, into pos−−, or the mutant obtained by applying the operator ror (relational operator replace- ment) to transform statement pos>0 into pos<0, will not be useful in gauging or improving thoroughness of the test suite.
Valid and equivalent: Mutants that cannot be distinguished from the original pro-
- gram by any execution. For example, we can apply the operator abs (absolute value insertion) to replace pos (which is always non-negative) with abs(pos), so that if (pos > 0) becomes if (abs(pos) > 0).
Valid and non-equivalent: Useful mutants, which are valid and not equivalent to the
- original program, have behaviors that differ from the original program in only a small fraction of possible executions. For example the mutant obtained by applying the operator sdl (statement deletion) to remove the statement if (pos
- >= BUFLEN−2) fail("Buffer overflow"); will fail in where the buffer overflow check should be triggered, and is therefore useful in determining whether the test suite includes this important case.

#### Chapter 17
- Two possible approaches, each appropriate in some circumstances, are fingerprints and on-line comparison.
- The fingerprint approach stores a value computed from the output, rather than the output itself. Cryptographic hash functions such as MD5, for example, produce a compact and seemingly random signature corresponding to an arbitrary length text block, such as a suitable text representation of the output of a trusted implementation. If the same signature is obtained by applying the cryptographic hash function to the program under test, with very high probability the complete outputs are identical. It does not matter whether the hash function is secure in the sense that it is difficult for an adversary to purposely produce a hash collision, so cheap and common cryptographic hashes are apt to be perfectly adequate even if they are obsolete for applications in computer security. A weakness of this approach is that a test failure (a difference between computed hashes) provides very little diagnostic information. It does not, for example, indicate whether the difference between predicted and observed output is small or large, or whether it appears near the beginning of the output or near the end.
- An on-line comparison oracle does not store the output of the trusted alternate version, but rather runs the trusted version in tandem with the version under test, incrementally comparing output as it is produced. All but a small portion of the output can

<!-- p.549 --> be discarded as soon as it has been used in the comparison. On-line comparison oracles avoid some of the shortcomings of fingerprints, and in particular they can provide better diagnostic information from a failed test case. However, they are considerably more complex to implement, and require more execution resources (which is seldom a property if the only resources required are memory and computation time, but becomes more problematic if the necessary resources include an external device such as a robotic arm).
- The "test first" approach associated with extreme programming aligns test oracles with program specification by using test cases (which include pass/fail criteria) as a form of specification. In this sense it meets our stated goal of unifying specification and test oracle. However, it bridges the gap in expressiveness by imposing the limitations of run-time checking on the specification statement. Thus the underlying problem of tension between expressiveness and efficient checking has not really gone away, but its cost has been moved from a gap between specification and oracle to a gap between the specification we would prefer to state and the specification we can express through test cases.
- Advantages of off-line checks may include:
- A computationally expensive analysis may be performed with limited perturbation of the running program.
- The same event log may be used for several different checks.
- Because logs may be retained between runs, it is possible to design a test case that involves more than one execution, e.g., comparing logs produced under different circumstances.
- Some problems of on-line self-checks (e.g., retention of "before" values) become trivial when analyzing a log file.
Advantages of on-line self-checks over off-line log analysis may include:
- Direct access to program state is sometimes much simpler and more efficient than recording an adequate log record. For example, recording the state of a collection data structure after each operation is likely to be much more expensive than checking a structural invariant during execution.
- Production of a log record is essentially a side effect of program execution. Log recording may itself cause program failure, for example when available storage for log retention is exhausted. If logging is activated for testing and disabled in the production environment, we have introduced a potentially significant difference between the tested program and the program in use.

<!-- p.549 -->

<!-- p.550 -->
Solutions to Exercises

#### Chapter 18
- Local face-to-face meetings are easier to organize. Asynchronous "meetings"
(really an exchange of messages) are less dynamic and sometimes less efficient than synchronous communication, but opportunity for synchronous meetings at a distance (teleconferencing) may be limited by time zone differences (e.g., 8am in Eugene is 5pm in Milan) and are more dependent than local meetings on communication technology (which may range from instant messaging or telephone to video conferencing). Thus, distributed inspection requires careful organization of synchronous and asynchronous work to use meeting opportunities and support effectively.
- Distributed meetings are also more taxing and than face-to-face meetings, and less effective at building and maintaining personal relationships among team members, though the gap is likely to narrow as communication technology support improves.
Even the best technology support is unlikely to completely erase the difference; for example, cookies brought in by one team member cannot be effectively shared through an audio or video link.
- On the other hand, local inspection can take advantage only of the personnel at a single location, while the most appropriate personnel may be distributed across locations. A local inspection meeting in Eugene would not be able to include experts in device interfacing situated in Milan, and the Milan team would be without the mapping and geographic information system expertise of their Eugene teammates. This is particularly apt to be problematic for inspection of requirements and overall design documents, which are typically wider in scope than detailed design and code. And while a face-to-face local meeting may be more effective than meeting at a distance for team-building, the need for building and maintaining camaraderie may be greater between members across sites, e.g., between test designers in Eugene and Milan.
- Because both local and distributed forms of meetings have value and limitations, a hybrid approach may be employed. Simple inspection sessions may be carried out asynchronously by individual inspectors without regard to location, with local local face-to-face meetings for checking complex properties when the necessary expertise is available locally, and distributed asynchronous work and synchronous meetings for the checks that involve experts spread across locations.
- 1. A useful study would focus on the ongoing cost of inspection. Start-up costs of designing the inspection process, acquiring tools, constructing initial checklists, training, etc., are less significant if amortized over the long term, and can be ignored in an initial evaluation. The most significant costs by far are human re- source (time spent by people on inspections and preparation for inspections) and, in some cases, impact on project schedule (where difficulty scheduling meetings leads to a schedule impact out of proportion to the actual time spent on inspec- tion). Time spent in inspection meetings and on particular inspection activities
- (e.g., individual reading and review) is an incomplete record of cost, but is not too difficult to measure in most organizations, and is a reasonable choice for a pilot study.

<!-- p.551 -->
While we may anticipate long term benefits like spread of knowledge through the organization, we should concentrate on the most unambiguous and easily measurable benefits in the pilot study. Faults found in inspection can be counted, and we may characterize them depending on whether and how they would have been detected without inspection. We may look for these effects in the number and kinds of faults found in each stage of testing and in bug reports for a fielded system. We may observe an actual decrease in testing effort, or we may be able to impute a potential decrease in testing effort if the number and seriousness of some class of faults is decreased far enough to justify a reduction in testing for that class of faults. Where inspection at an early stage reduces faults detected at a later stage, we can also infer a benefit in the difference between the cost of early repair and the much higher cost of repairing that fault later.
To quantify benefits of revealing faults that would otherwise remain undiscovered until the product is delivered, we need to take into account both the effort saved in fixing the faults (analogous to the difference between the cost of a fault discovered during unit development and test and a similar fault discovered during system test), and the impact on customers. Assessing potential impact on customers may be difficult to do with much precision and credibility. An alternative is to characterize the cost of detection in some other manner. For example, if inspection reveals some deadlocks that would otherwise go uncaught, we could try to identify the same class of faults with another technique such as model checking, and evaluate the benefit of inspection as the difference in effort between inspection and the other technique.
2. It is notoriously difficult to perform sound studies of human performance in a work setting. Projects are never identical (particularly in software, which does not involve people in the mass duplication portion of manufacturing), individuals and teams are never identical in skills and background, and performance may depend on novelty and practice. With unlimited resources, we might control for individual and project variation by having each of several teams perform each of several projects under different conditions.
Since we never have the luxury of running each of several real projects several times, we must try to obtain credible comparison within or across projects and control as well as possible for confounding effects, knowing that both approaches have certain risks (or "threats to validity"). These include positive and negative effects of change (the Hawthorne effect, in which novelty leads to expectation and realization of improvement, and learning effects, in which people become better at an activity through practice and familiarity). We can typically do a little better at controlling for these effects across projects than within a single project, where for example the costs and benefits of inspection might vary greatly between the business logic subsystem and the human interface, and the experience of an individual with inspection in one part of the system might later impact that person's performance on another part. On the other hand, the cost of a project-to-project comparison may be higher, and in smaller organizations we may seldom have two sufficiently similar projects, with sufficiently similar teams, running concurrently. A typical approach (also imperfect but sometimes

<!-- p.552 -->
Solutions to Exercises
- the best we can do, at least initially) is to compare a pilot project to the record of a similar project in the recent past.
- The cost of inspection can be approximated as the effort required for inspection and meetings. The cost of an analysis tool includes costs of purchasing, personnel, formalization of properties, execution of analysis and interpretation of results. The purchasing cost is the cost of the licences. Personnel cost may derive from the need of hiring people with specific skills. Formalization cost is the effort to express properties as required by the analysis tools. Execution cost is the effort required to execute the analysis. Interpretation cost is the effort required to interpret the results of analysis and identify the related faults.
- Some costs may be negligible, depending on the analysis. For example, a simple lockset analyzer described in the next chapter does not require specific skills, the definition of the properties to be checked is built in the tool and interpretation of error messages is easy. Thus relevant costs are purchasing and execution. On the other hand, model checkers ask for specific skills that impact on the costs of the personnel involved in the analysis, require properties to be formalized in a specific way, and results may not be easily interpreted in terms of source code.
- Variations on the following list are possible. A good solution to this exercise should have good justifications for the selected ...
- The three classes of tools that can optimize inspection effort are:
Feature Highlighter that scans the checklist and identifies and highlights the part of
- the artifact that correspond to the features and the items currently inspected. For example, when using the Java checklist in Table 18.4 at page 346, a Feature
- Highlighter would highlight the header of the files, when considering the entry
- FILE HEADER of the checklist, the footer of the file when considering the entry
- FILE FOOTER, etc.
- A Feature Highlighter reduces the inspection and meeting overhead, and main- tains the focus of the inspectors on the creative aspects of the inspection (check if items are satisfied and not look for items in the artifact to be inspected).
Result Tracker: A Result Tracker keeps track of the results of the inspection and re-
- lates them to the inspected artifact. For example, referring to the Java checklist in
- Table 18.4, a Result Tracker Would indicate the parts of the code that violate the items of the checklist, and would link them to the comments of the inspectors.
- A Result Tracker help both inspector and developers to quickly locate problems, identify faults and keep track of progresses.
Meeting Manager: A Meeting Manager supports meeting organization and execu-
- tion with features to quickly plan meetings according to the schedules of the participants, automatically distribute information required for meetings, meet synchronously and asynchronously in local or distributed environments.
- A Meeting Manager reduces the effort waste in organizing meetings and avoid inconveniences that may derive from distraction.

<!-- p.553 -->
- We can turn on the attention and participation of inspectors by (1) making them active part of the process and (2) define suitable rewarding mechanisms. Passive participation of inspectors can be avoided by assigning inspector specific (individual) roles according to their expertise, and giving them responsibility for the assigned roles. We can for example identify the expert of some classes of design patterns, who will be in charge of double checking items related to those patterns, and of speaking up when such items occur in the artifact to be inspected. The necessity of triggering the discussion according to the assigned role forces inspectors to pay attention to the whole inspection sessions, and increases active participation in the process. Passive participation of inspectors to meetings can also be discouraged by rewarding mechanisms that for example depend on the contribution of inspectors to fault identification. As often happens, rewarding mechanisms may bring unexpected side-effects in the overall process, and must be carefully evaluated in the specific context.

#### Chapter 19
- A variety of examples are possible.
If we consider only intraprocedural analysis, then one way that lock(l) ... unlockl might present extra challenges is by involving control flow, especially with correlation of conditions:
if (i < 20) { lock(l);
} if (i <= 21) { x = f(y); // x is variable to be protected
} if (i <= 21) { unlock(l);
}
Because synchronized blocks are syntactic structures, the locking and unlocking operations they imply cannot be intermixed with conditional control flow in this manner, and it is simple to determine that the lock is held everywhere within the block.
Another problem that arises when lock(l) and unlock(l) are not grouped together syntactically is that they might not appear in the same procedure (method or function).
Rather, the lock is acquired in one procedure, and then control is passed to another procedure which is required to release the lock after accessing the object. For example, code that attempts to implement the two-phase locking protocol to ensure serializable transactions may acquire a lock for each data item before accessing it, but defer releasing those locks until a transaction unit is committed.
- A lock is identified with an object, but it is referenced through a variable, so determining whether the same lock is always held at a particular program point re-

<!-- p.554 -->
Solutions to Exercises quires determining whether the lock variable l in a surrounding synchronized(l) { . . .} always refers to the same object. This can be arbitrarily hard (i.e., undecidable in general), because the variable binding may be determined through an arbitrarily complex computation:
l = f( v, w, x );
synchronized(l) {
- x = g(v, w);
}
- The simplest approach may be to provide a user option to revive all previously suppressed error reports. The advantage of simplicity is balanced against the serious disadvantage that this approach is unselective, and lets the user see potentially important error reports only at the cost of wading through many reports that remain irrelevant. Allowing the user to indicate particular error reports that should no longer be suppressed does not solve this dilemma, because the user gains no information if reactivating error reports X, Y, and Z results in seeing error reports X, Y, and Z.
- More value may be obtained by letting reactivation be triggered (always, or only optionally) by conditions. For example, when suppressing a particular error report, the user might be given a chance to provide rationale in the form of a program assertion, and the error report might be revived when violations of the assertion are observed.
An approach that would place less burden on the user would be to revive suppressed error reports only when surrounding code has been changed in certain ways. Triggering changes could be detected statically (e.g., checking at a statement might be reactivated if another statement on which it is directly control or data dependent has been changed), or dynamic (e.g., using a run-time analysis tool like Daikon to note that a relevant condition that used to be always true is now sometimes violated).
- For four variables, with three possible values each, there are (23)4 = 4096 possible tuples of sets of FSM states; each possible value is representable in 12 bits. There are 2(34) = 281 possible sets of tuples of FSM states; each set is representable in 81 bits, around 7 times as large as the tuples-of-sets representation. Solution times are also likely to be larger for the sets-of-tuples representation, not only because of more work in each step to manipulate the larger representation, but also because the number of computational steps is related to the number of different approximations encountered before reaching a final value, which is likely to be much greater for the sets-of-tuples representation.5
- The extra cost of the sets-of-tuples representation buys the ability to correlate values of the variables. For example, suppose we were attempting to verify (w∨x) ⇒¬(y∨z).
Suppose x is sometimes true and y is sometimes true, but they are never true at the same
5When a powerset lattice is used to iteratively find a fixed point solution, the number of steps is proportional to the height of the lattice, which is equal to the number of bits in the representation. We can think of each refinement to the approximation as flipping at least one bit from zero to one; monotonicity guarantees that we never flip bits from one to zero.

<!-- p.555 --> time. Analysis using the tuple-of-sets representation might encounter the values
- ⟨{False},{True},{False},{False}⟩ at some program point, and later encounter
- ⟨{False},{False},{True},{False}⟩ at the same program point, and merge them to
- ⟨{False},{False,True},{False,True},{False}⟩
The fact that the True values of x and y were encountered at different times is lost, and the analysis inaccurately reports the possibility of x and y being simultaneously true and violating the property. The more expensive sets-of-tuples representation avoids this inaccuracy.
Given these trade-offs, it is clear that we should prefer the tuples-of-sets representation whenever we do not depend on corrrelating values, but may be forced to use the sets-of-tuples representation when we require its precision in correlating values. A practical application arises in lockset analysis, where we sometimes need to know that read accesses to a variable are protected by at least one of several locks, while write accesses are protected by all of those locks.

#### Chapter 20
- The architectural design will minimize risk to the extent it separates questions about particular printers or printer drivers from questions about the behavior of the software. All printing functionality must be through a small subsystem with very welldefined interfaces, both the interface to other parts of the software (call it the client interface) and interfaces to printers or printer drivers (call it the printer interface).
Moreover, those interface definitions must be independent, meaning that one can effectively make a judgment about correct use of the client interface without reference to the printer interface, and vice versa. With this decomposition, construction and testing of the printing subsystem can be scheduled earlier in the project, and testing with actual printers can begin earlier, long before access to the physical printers becomes a resource bottleneck. If the two interfaces are well-enough specified, risk of finding serious problems when the completed software is tested with actual printers should be greatly reduced.
This modularization is generally in line with good software engineering principles, and should align well with the needs of the development manager. For example, the same separation of concerns protects the development manager from risks associated with requirements changes. However, the degree of specification detail and programming discipline required is likely to be more than would otherwise be justified, and some negotiation and compromise may be required.

<!-- p.555 -->

<!-- p.556 -->
Solutions to Exercises
- Externalizing software development reduces the control over progress, delivery time and quality. This leads to risks of missing deadlines and delivery of poor quality software. We can reduce the impact of these risks by externalizing the development of modules with low impact on critical paths, anticipate test and analysis activities, agree with the external development team on measurable test and analysis activities to be executed before delivery, define acceptance test suites to be executed on the delivered modules, schedule activities to allow for some extra time to recover from unexpected delays.
- The distribution of fault types versus triggers indicates which types of test cases reveal the different classes of faults. Unexpected distribution of fault types vs triggers may derive from bad design of test cases or erroneous classification of test cases. If test cases are badly designed, test designers should add appropriate test cases; if test cases are badly classified, test designers may revise the test documentation, and define an incentive structure to avoid erroneous classifications.
- The distribution of fault types versus impact indicates the impact of the different types of faults on the customers. Test designers may revise the plan, so that test cases that reveal fault types with severe impact are executed early.
- Fault qualifier may be correlated with age and defect type. Test designers can analyze age versus qualifier to monitor development progresses: an increasing number of faults due to missing code in base code may for example indicate problems in specifications and design. Test designers may analyze defect type versus qualifier to relate specific development phases to classes of faults: if for example some defect types relate mostly to missing code, they may derive from poor specifications or design.

#### Chapter 21
- Failures when attempting to read from an empty file may be violations of value domains or of capacity or size limits, caused by implicit assumptions about files. Failures when reading a file containing a syntax error could also be violations of value domains, but are probably better classified as missing or misunderstood functionality, since the most likely cause is wrongly assuming that files are always checked before being read, e.g., when generated.
- Thread integration is preferable when we can easily identify self-contained functionality that includes many modules, for example, maintenance management, configuration management, customer management, etc. Critical module integration testing is preferable when implementation risks are concentrated in particular components or modules. For example, if we use new technology, e.g., a new middleware layer, or if failures may cause severe damage, e.g., in the security kernel.
- If bottom-up portions of the backbone strategy are in places where stubs would be more expensive to build than drivers, and top-down portions are in places where

<!-- p.557 --> drivers are more expensive than stubs, then the overall cost of producing scaffolding may be reduced.

#### Chapter 22
- Test cases that may serve both during final integration and early system testing typically refer to end-to-end behavior checked while integrating subsystems. For example, many test cases of the test suite designed for the integration of the human interface with the business logic of the Chipmunk Web presence may serve both purposes. Such test cases may be be executed with a partially stubbed infrastructure as integration test cases, and with the whole system as system test cases. For example, we might define a test case for the "check configuration" functionality of the "build your own computer" feature, use it to test integration of the user interface, business logic, and database components, and continue using it in early system testing.
Integration-only test cases typically check interactions of internal subsystems that do not correspond directly to end-to-end behavior. For example, we might define an integration test case that involves adding to a computer a component not found in the database, requiring the check configuration function to react robustly to that situation, though the we also ensure with client-side and server-side data validation that the situation can never arise in actual system execution.
System-only test cases check global properties that characterize the system as a whole, but not partial integration of subsystems. This is the case of many nonfunctional properties, e.g., performance properties that depend on the behavior of the whole system. For example, although we would design module and integration test cases related to response time design goals, the ultimate check of overall response time bounds would be from system-only test cases.
- Testing responsibility should typically be shifted from the development to an independent quality team when it becomes necessary avoid a predominance of development over quality issues as time and effort become critical, and pressure on developers mounts. Training issues may also impact the decision: Not all good developers may have good testing skills or vice versa, so dividing responsibility may simplify identification of staff with suitable skills.
Shifting testing responsibility from a development to a quality team becomes costeffective when test case design does not require deep knowledge of implementation details. This usually happens when moving from unit and early integration testing to subsystem and system testing. Thus it is often wise to shift responsibility when moving to subsystem integration testing. Quality teams may also be responsible for monitoring early testing performed by developers, e.g., by checking unit test coverage and inspecting the results of early testing.
Shifting testing responsibility to a quality team may be impractical when the size of the project or organization is small or the cost of shifting in terms of training on the product and the process is higher than the anticipated benefits.

<!-- p.557 -->

<!-- p.558 -->
Solutions to Exercises
- Properties that cannot be efficiently verified with system testing include those that refer to users' perception, those that refer to unexpected behaviors, and many internal properties. The first category, user perceptions, includes many usefulness properties such as ease of reaching some information or navigating in the application, as well as some dependability properties, such as mean time between failure and availability, which depend on usage. The second category, unexpected behaviors, includes security properties regarding protection of the system from malicious attacks. The third category, internal properties, includes maintainability, modularity, etc, which are not primarily properties of system behavior and for which testing is therefore not the appropriate assessment.
- For a property of user perception (e.g., ease of navigation), we try to establish a set of concrete and testable conditions early with usability prototyping and assessment, preferably performed by a human interface team. Some of those conditions may be verified through inspection (e.g., checks for compliance with standards for meaningful labels and ordering of fields on a screen), and some through automated testing (e.g., bounds on response latency). The actual usability properties would meanwhile be validated in an ongoing series of user assessments, from the earliest interface mock-ups through the actual system.
- Dependability properties like mean time to failure and availability are statistical in nature, and must be measured relative to profiles of actual or presumed usage. Random tests, distinct from systematic system tests, are generated from usage profiles and used to derive statistical estimates and confidence.
- One can never thoroughly test for response to completely unexpected events, but one can often make useful assessments of likely response to rare and undesired events.
Security testing, for example, is always relative to a threat model which gives some characteristics of the nature of a possible attack. A combination of inspection, static analysis, and testing under extreme or unusual conditions can be used. For security, a
"red team" may be employed to devise attacks, enriching the threat model as well as directly testing protection.
- Internal properties such as modularity and maintainability may be assessed in design and code inspections and, to some extent, with static program analyses (although one must avoid confusing proxy measures such as coupling and module size with the actual properties of interest).
- A typical case of resource limitations that impact system more than module or integration testing is that of some embedded software systems that execute on expensive equipment. If, for example, we consider the software that drives an aircraft flight simulator, we may be able to run most module and integration test cases with a scaffolding of average complexity, but we may need expensive flight simulator hardware to run many system tests, and scheduling of system testing may suffer much more than module or unit testing from limited availability of the hardware platform. Similarly, software than runs on large and expensive networks may suffer from resource limitations during system testing, but not during module or integration testing. This is the case, for example, of the software of a mobile phone network that needs a whole network for final system testing, but whose modules can be tested with suitable scaffolding

<!-- p.559 --> and a small or simulated network.
- The property must be checked as part of acceptance and not system testing, since it is refers to qualitative measures that depend on customers' feelings ("perceive",
"convenient", "fast", "intuitive").
To check the property as part of system testing, we would need to reformulate it referring to quantitative metrics strongly associated with customers' perception, but that can be measured independently from them. To formulate the property in quantitative terms, we can rely on usability principles that relate measurable characteristics of the interface to perception and reaction time, e.g., by limiting the choices in each page of the Web application, steps required to complete an operation, and response latency.
Each window of the purchasing application must include no more than ten choices. Choices must be highlighted always with the same style, which must conform to W3C guidelines. Users must be able to purchase products in any legal configuration in less than 5 steps, where a step involves interaction with a single screen layout. Erroneous choices must be signalled explicitly to users and must indicate possible recovery actions. The response time of the application to each user choice must not exceed 100 milliseconds under peak traffic, where peak traffic is simultaneous access of up to 1000 customers.
The reader should notice that the reformulation is not perfectly equivalent to the original property, and do not substitute for a final acceptance testing phase, but allows many checks to be performed earlier at interface design time and during subsystem and system testing, to reduce testing and rework costs.

#### Chapter 23
- Some of the possible differences in tooling for each of the pairs of projects are rather obvious, but some less obvious differences are also possible.
- Java-only versus mixed language development: The obvious difference is that we may have tools specific to each development language. For example, we might use one testing framework for Java, and another for Python, even if they provided essentially similar functionality. A more interesting difference is in singlelanguage versus multi-language development — integrating analysis across languages is likely to be a larger challenge than providing analysis for each of the languages individually.
- Larger and longer projects require more thorough (and, unavoidably, more bureaucratic) process and documentation than shorter, smaller projects. This is equally true for managing the quality process as for managing development of product code. Tool support for the larger project will almost certainly involve collecting and integrating much more information, in greater detail, than for the

<!-- p.559 -->

<!-- p.560 -->
Solutions to Exercises
- smaller project. Also, the larger project may reasonably make larger invest- ments in tools specialized to that project than would be justifiable for the smaller project.
- Tooling for the information system will be similar to other information systems.
- The interesting part of the question is tool support for testing the weather sim- ulation. Test oracles for simulation software pose a challenge in distinguishing correct behavior from other, plausible-looking but flawed results. A typical ap- proach to validation is to "predict the past" by running a model of past known behavior. This is particularly appropriate for weather simulation, and we would expect a testing framework that allowed replaying of models with past data and comparison to a record of actual weather in that period.
- One simple approach is to forbid (and scan for) string constants in source code, or string constants of more than n alphabetic characters. A simple script in Awk, Perl, or Lex can be written to perform this check. Since quoted strings might still be needed in some contexts, one could either provide a way to indicate strings that will definitely not appear in messages, or one could partly automate that task with interprocedural data flow analysis to distinguish string constants that definitely will, may, and definitely will not be propagated to user messages.
- Limitations of human memory make us very bad at the sort of mental bookkeeping needed to check non-local properties, so automating that check is almost certainly the better investment. Exceptions are possible, for example if the local property is safety critical and violations of the global property are merely annoying.

#### Chapter 24
- Agile software development methods prescribe a precise set of test cases that must be executed during development. For instance, the sidebar on page 381 requires executing unit and integration test suites at each development step. We can derive an analysis and test strategy template from the description of our favorite agile method, and instantiate the template for the specific organization or project. (Readers familiar with a particular agile software method are encouraged to produce an analysis and test strategy template for that method.)
- Some elements of a standard test plan can be derived from the organization of the project according to the adopted method: items to be verified (all units corresponding to user stories), suspend/resume criteria (usually all tests must be passed, but we may adopt different criteria in specific cases) and test deliverables (at least the ones that can be produced automatically). Other elements may be deduced only partially. The overall process includes information about resources and responsibilities, but we may need to refine the preliminary information for some methods. Features to be tested, tasks and schedule are partially implied by the method, but may need to be adapted to the specific situation.

<!-- p.561 -->
A typical test tool, such as JUnit, provides information that could be used to automatically produce test suite and test case specifications as well as detailed test reports.
It may be useful to add Javadoc comments to link JUnit tests to user stories (and thereby to the test plan). Summary reports may be generated automatically from detailed reports.
- To define a tabular specification of a suite of test cases, we can distinguish between information common to the whole suite, and information that characterizes each test case. We can keep the information common to the whole suite as "global information" outside the table, and we can define a column for each item that characterizes the test cases.
Referring to the test case specification at page 464, Test Item is common to all the cases of the suite, and can be kept outside the table. All other items vary among test cases and thus will correspond to columns of the table.
We will have simple columns for Test Case Identifier (TC id.), Output Specification (Output), Environmental Needs (Env. Needs), Special Procedural Requirements (Special Proc. Req.), and Intercase Dependencies (Intercase Dep.)
The input specification will correspond to a set of columns, one for each input item:
Model number (Model No.), Number of required slots for selected model (#SMRS),
Number of optional slots for selected model (#SMOS), ..., Number of components in
DB (No. Comp. in DB). Each input item is characterized by a Test case specification (Spec) and a Test case (Value), and we will thus have two columns for each of the items that characterize the input. Some items may not be required: In our example, correspondence of selection with model slots is not necessary, since it can be deduced from the other fields, and we thus did not include it in the table.
Even in a more compact format, tables may grow fairly large. Test Designers will typically use spreadsheets, which can easily accommodate tables larger than a printed page. On the following page we present the table in two levels to fit the page size.

<!-- p.562 -->
Solutions to Exercises
Overall structure of the tabular specification
- Test Case Specification and Data
TC Id.
- Output
- Env.
- Special
- Inter
- Model No.
- No. Comp. In DB
- …
- …
- Needs
- Proc.
- Case
Spec Value …
- …
- Spec
- Value
- Req.
- Dep.
WB07-15.01.C09 valid
- C20
- …
- … many
- DBc1 valid
- EN1
WB07-15.01.C10 valid
- C22
- …
- … many
- DBc1 valid
- EN1
…
- …
- …
- …
- …
- …
- …
- …
- …
- …
- …
Input Specification
- Test Case Specification and Data
- No. Req <>
- No. Opt <>
- No. Mod.
- No.
Model No.
#SMRS
- #SMOS empty empty
- Req. Sel.
- Opt. Sel. in DB
- Comp. In
Spec Val
Spec Val Spec Val
- Spec
- Val
- Spec
- Val Spec
- Val
- Spec Val
- Spec Val Spec Val
- = No.
- < No. all
- Req. all
- Opt.
- DB
- DB valid C20 many
- none
- Req. Sl.
- Opt. Sl. valid
- C09 valid
- C09 many m1 many c1
- = No.
- < No. all
- Req. all
- Opt.
- DB
- DB valid C22 many
- none
- Req. Sl.
- Opt. Sl. valid
- C10 valid
- C10 many m1 many c1
…
…
…
…
- …
- …
- …
- …
- …
- …
- …
- …
- …
- …
- …
- …
- …
- …
- When the information in a cell is large, we may use a reference to a detailed description, to keep the size of the table manageable.
- In the example, the values of Required component selection (Req. sel.) and Optional component selection (Opt. sel.) are lists of actual components, and include a number of elements that vary from case to case. We use references to lists outside the table (Req.C09, Req.C10, Opt.C09, Opt.C10) to keep the table small. The values of Number of models in DB (No. Mod. In DB), Number of components in DB (No.
Comp. In DB), Environmental needs (Env. Needs) and Special procedural requirements (Spec. Proc. Req.) may be complex descriptions that do not fit reasonably in a table cell. We use references to external descriptions: DBm1, DBc1, EN1. Intercase dependencies (Intercase Dep.) will include a list of table entries. A dash (-) indicates that the value is not relevant for a test case.
- The features of a checklist for inspecting test design specification documents correspond to the sections that characterize the document: Test Suite Identifier, Features To Be Tested, Approach, Procedure, Test Cases and Pass/Fail Criterion. For each feature, the items to be checked depend on the automatic checks available in the company: We may for example check for uniqueness and compliance of the Test Suite
Identifier with Company standards, unless the Id is automatically generated or checked.

<!-- p.563 -->
FEATURES (where to look and how to check):
item (what to check)
TEST SUITE IDENTIFIER: is the ID ...?
- yes no comments compliant with Company standards unique
FEATURES TO BE TESTED: is the feature ...?
- yes no comments clearly identified or specified
APPROACH: is the approach...?
- yes no comments clearly specified compliant with applicable test strategy and standards appropriate for application domain and feature to be tested applicable with the available tools and knowledge
PROCEDURE
- yes no comments procedure is executable procedure is automated to the extent possible description is unambiguous description is complete and self-contained
TEST CASES: does the set of test cases satisfy the following properties?
- yes no comments meets criterion imposed by the test approach
PASS/FAIL CRITERION: is the criterion ...?
- yes no comments compliant with applicable strategy and standards unambiguous easily verifiable
Checks on single test cases do not belong to this checklist, but to a checklist for test case specification documents.
The checklist does not includes checks of sections common to all technical documentation (Title, Approval, History, Table of Contents, Summary, etc), which belong to a general checklist for inspecting documents and not to a checklist to inspect a specific class of documents. (In some cases, general and specific checklists may be merged in a single checklist for practical purposes, but the checklists are conceptually distinct).
- Some design decisions and considerations include
1. A single top-level repository or multiple repositories?
- Distributed development (Milan and Eugene) suggests posssibly using dis- tinct top-level CVS repositories, which are more difficult to manage but may avoid performance and availability issues for distant users. The choice may depend on whether other aspects of the repository organization tend to break down along geographic lines. We could even choose to arbitrar- ily divide the repository along geographic lines (all Milano-based artifacts in one repository, and all Eugene-based artifacts in another, regardless of document kind or role), but this is likely to conflict with other considera- tions.

<!-- p.564 -->
Solutions to Exercises
- 2. Break down by artifact kind (e.g., design document versus source code) or by subsystem (e.g., business logic versus Web interface)? There will be breakdown by several criteria, but which divisions are subordinate to which others?
- Where two sub-hierarchies should mirror each other (e.g., unit test suites associated with source code units), it is helpful for them to be near each other in the organization; inconsistencies are harder to avoid and repair when they involve parts scattered throughout the organization.
- 3. Separate sub-hierarchies for documentation in each language, or one hierarchy of documents with different language versions kept together.
- This decision has elements of the previous one. It is likely that the or- ganization of documents mirror each other (e.g., chapter 3 of the English- language user manual probably corresponds to chapter 3 of the Italian user manual), which suggests keeping them close together in the organization.
- Other design choices and considerations are also possible.
