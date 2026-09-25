# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 18: Inspection

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 363–376 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.363 -->

### Chapter 18

## Inspection
Software inspections are manual, collaborative reviews that can be applied to any software artifact from requirements documents to source code to test plans. Inspection complements testing by helping check many properties that are hard or impossible to verify dynamically. Their flexibility makes inspection particularly valuable when other, more automated analyses are not applicable.

#### Required Background
- Chapter 2
This chapter discusses complementarities and trade-offs between test and analysis, and motivates the need for alternatives to testing.

#### Overview
Inspection is a low-tech but effective analysis technique that has been extensively used in industry since the early 1970s. It is incorporated in many standards, including the
Capability Maturity Model (CMM and CMMI) and the ISO 9000 standards, and is a key element of verification- and test-oriented processes such as the Cleanroom, SRET and XP processes.1
Inspection is a systematic, detailed review of artifacts to find defects and assess quality. It can benefit from tool support, but it can also be executed manually. Inspection is most commonly applied to source code, but can be applied to all kinds of artifacts during the whole development cycle. It is effective in revealing many defects that testing cannot reveal or can reveal only later and at higher cost.
Inspection also brings important education and social benefits. Junior developers quickly learn standards for specification and code while working as inspectors, and expert developers under pressure are less tempted to ignore standards. The sidebar on page 342 summarizes the chief social and educational benefits of inspection.
1See the sidebars in Chapter 20 for additional information on Cleanroom, SRET, and XP.

<!-- p.364 -->
Inspection

#### Social and Educational Benefits of Inspection
While the direct goal of inspection is to find and remove defects, social and educational effects may be equally important.
Inspection creates a powerful social incentive to present acceptable work products, even when there is no direct tie to compensation or performance evaluation. The classic group inspection process, in which the author of the work under review is required to be a passive participant, answering questions but not volunteering explanation or justification for the work until asked, especially magnifies the effect; it is not easy to listen quietly while one's work is publicly picked apart by peers.
Inspection is also an effective way to form and communicate shared norms in an organization, not limited to rules that are explicit in checklists. The classic inspection process prohibits problem solving in the inspection meeting itself, but the necessity of such a rule to maintain momentum in the inspection meeting is evidence for the general rule that, given opportunity, developers and other technical professionals are quick to share experience and knowledge relevant to problems found in a colleague's work. When a new practice or standard is introduced in an organization, inspection propagates awareness and shared understanding.
New staff can be almost immediately productive, individually reviewing work products against checklists, accelerating their familiarization with organization standards and practices. Group inspection roles require some experience, but can likewise be more effective than traditional training in integrating new staff.
The social and educational facets of inspection processes should be taken into account when designing an inspection process or weighing alternatives or variations to an existing process. If the alternatives are weighed by fault-finding effectiveness alone, the organization could make choices that appear to be an improvement on that dimension, but are worse overall.

<!-- p.365 -->
- The Inspection Team

#### The Inspection Team
Inspections are characterized by roles, process, and reading techniques, i.e., who the inspectors are, how they organize their work and synchronize their activities, and how they examine the inspected artifacts.
Inspection is not a full-time job: Many studies indicate that inspectors' productivity drops dramatically after two hours of work, and suggests no more than two inspection sessions per day. Thus, inspectors are usually borrowed from other roles: junior and senior software and test engineers, project and quality managers, software analysts, software architects, and technical writers. The same studies highlight the delicate relation between inspectors and developers: The efficacy of inspection can vanish if developers feel they are being evaluated. In classic approaches to inspection, managers and senior engineers who participate in inspection sessions are often borrowed from other projects to avoid misinterpreting the goals of inspection.
Inspectors must be selected in a way that balances perspectives, background knowledge, and cost. A developer is most knowledgeable about his own work, and is an invaluable resource in inspection, but he cannot forget days or weeks of hard development work to see clearly all the details that are apparent to someone reading an artifact for the first time. Inspection can benefit from discussion among many inspectors with differing perspectives and expertise, but the cost of inspection grows with the size of the inspection team.
Classic inspection postulates groups from four to six inspectors, but recent studies question the efficacy advantages of large groups of inspectors over groups of two.
Modern approaches prescribe different levels of inspection: simple checks performed by single inspectors and complex check performed by groups of two inspectors, reserving larger groups for inspections requiring special combinations of expertise.
Single inspectors are usually junior engineers not involved in development of the artifact under inspection. They combine inspection with training, learning basic standards for specification and programming by checking compliance of artifacts with those standards. Junior engineers are usually paired with senior engineers for checking complex properties. The senior engineer acts as moderator; he or she is in charge of organizing the inspection process and is responsible for the inspection results, while the junior engineer participates in the inspection and the discussion.
Large groups of inspectors (from four to six) balance junior and senior engineers, and may include the developer of the artifact under inspection. A senior engineer, usually a manager borrowed from a different project, plays the role of the moderator, organizing the process and being responsible for the results. Other software and test engineers, both senior and junior, are in charge of reading the inspected artifact, and of discussing the possible problems connected to the relevant elements. The developer is present when the inspection requires detailed knowledge that cannot be easily acquired without being involved in the development. This happens for example, when inspecting complex modules looking for semantics or integration problems.
Developers must be motivated to collaborate constructively in inspection, rather than hiding problems and sabotaging the process. Reward mechanisms can influence the developers' attitude and must be carefully designed to avoid perverse effects. For example, fault density is sometimes used as a metric of developer performance. An

<!-- p.366 -->
Inspection assessment of fault density that includes faults revealed by inspection may discourage developers from constructive engagement in the inspection process and encourage them to hide faults during inspection instead of highlighting them. At the very least, faults that escape inspection must carry a higher weight than those found during inspection.
Naive incentives that reward developers for finding faults during inspection are apt to be counterproductive because they punish the careful developer for bringing a highquality code to the inspection.

#### The Inspection Process
Inspection is not merely reading, but a systematic process that promotes efficiency and repeatability. Because inspection is expensive and not incremental (that is, reinspection after a change can be nearly as expensive as inspection of the original artifact), it must be placed to reveal faults as early as possible, but late enough to avoid excessive repetition. Consider, for example, source code inspection. Inspecting software still under construction may waste inspection effort on elements that are likely to change, but waiting until after integration and system test wastes testing effort on faults that could have been more cost-effectively removed by inspection.
- Different inspection activities may be scheduled at distinct development phases.
We can for example check for consistency and completeness of comments and coding standards before testing, and we can check for semantic consistency of the software after testing, to focus on key semantic aspects without being distracted by faults that can be easily identified by simple test cases.
- The inspection process is usually composed of three main phases: preparatory, review, and follow-up. In the preparatory phase, inspectors check that the artifacts to be inspected are ready, assign inspection roles, acquire the information needed for inspections, plan individual inspection activities, and schedule inspection meetings.
- In the review phase, inspectors review the artifact individually and in teams. Reviews follow a systematic and consistent process. The classic and most widely used inspection technique is based on following a checklist while reading the artifact, as described in Section 18.4. Other approaches include use-case and abstraction-driven reading techniques, designed to overcome delocalization in object-oriented programs, the many external references that make it difficult to inspect an individual class in an object-oriented program without global knowledge of the program structure.
- In the follow-up phase, inspectors notify developers of inspection results and schedule additional inspection activities if needed. The results of the review phase are summarized in reports that indicate possible problems. Developers and test designers examine the reports to identify actual defects and schedule their removal. The team may schedule follow-up checks that could be as simple as ascertaining that a correction has been made or as complex as a full re-inspection. Simple checks may use the reports themselves as checklists. If, for example, a previous inspection reported missing elements in the code, they may simply check that the elements have been added. If the previous inspection reported logical problems, on the other hand, the team might schedule a new review after the corrective actions to ensure the quality of the new version.

<!-- p.367 -->
- Checklists

#### Checklists
Checklists are a core element of classic inspection. They summarize the experience accumulated in previous projects, and drive the review sessions. A checklist contains a set of questions that help identify defects in the inspected artifact, and verify that the artifact complies with company standards. A good checklist should be updated regularly to remove obsolete elements and to add new checks suggested by the experience accumulated in new projects. We can, for example, remove some simple checks about coding standards after introducing automatic analyzers that enforce the standards, or we can add specific semantic checks to avoid faults that caused problems in recent projects.
Checklists may be used to inspect a large variety of artifacts, including requirements and design specifications, source code, test suites, reports, and manuals. The contents of checklists may vary greatly to reflect the different properties of the various artifacts, but all checklists share a common structure that facilitates their use in review sessions. Review sessions must be completed within a relatively short time (no longer than two hours) and may require teams of different size and expertise (from a single junior programmer to teams of senior analysts). Length and complexity of checklists must reflect their expected use. We may have fairly long checklists with simple questions for simple syntactic reviews, and short checklists with complex questions for semantic reviews.
Modern checklists are structured hierarchically and are used incrementally. Checklists with simple checks are used by individual inspectors in the early stages of inspection, while checklists with complex checks are used in group reviews in later inspection phases. The preface of a checklist should indicate the type of artifact and inspection that can be done with that checklist and the level of expertise required for the inspection.
The sidebar on page 346 shows an excerpt of a checklist for a simple Java code inspection and the sidebar on page 347 shows an excerpt of a checklist for a more complex review of Java programs.
A common checklist organization, used in the examples in this chapter, consists of a set of features to be inspected and a set of items to be checked for each feature.
Organizing the list by features helps direct the reviewers' attention to the appropriate set of checks during review. For example, the simple checklist on page 346 contains checks for file headers, file footers, import sections, class declarations, classes, and idiomatic methods. Inspectors will scan the Java file and select the appropriate checks for each feature.
The items to be checked ask whether certain properties hold. For example, the file header should indicate the identity of the author and the current maintainer, a cross reference to the design entity corresponding to the code in the file, and an overview of the structure of the package. All checks are expressed so that a positive answer indicates compliance. This helps the quality manager spot possible problems, which will correspond to "no" answers in the inspection reports.
Inspectors check the items, answer "yes" or "no" depending on the status of the inspected feature, and add comments with detailed information. Comments are common when the inspectors identify violations, and they help identify and localize the

<!-- p.368 -->
Inspection

#### Java Checklist: Level 1 inspection (single-pass read-through, context independent)
FEATURES (where to look and how to check):
Item (what to check)
FILE HEADER: Are the following items included and consistent?
- yes no comments
Author and current maintainer identity
Cross-reference to design entity
Overview of package structure, if the class is the principal entry point of a package
FILE FOOTER: Does it include the following items?
- yes no comments
Revision log to minimum of 1 year or at least to most recent point release, whichever is longer
IMPORT SECTION: Are the following requirements satisfied?
- yes no comments
Brief comment on each import with the exception of standard set: java.io.*, java.util.*
Each imported package corresponds to a dependence in the design documentation
CLASS DECLARATION: Are the following requirements satisfied?
- yes no comments
The visibility marker matches the design document
The constructor is explicit (if the class is not static)
The visibility of the class is consistent with the design document
CLASS DECLARATION JAVADOC: Does the Javadoc header include:
- yes no comments
One sentence summary of class functionality
Guaranteed invariants (for data structure classes)
Usage instructions
CLASS: Are names compliant with the following rules?
- yes no comments
Class or interface: CapitalizedWithEachInternalWordCapitalized
Special case: If class and interface have same base name, distinguish as ClassNameIfc and ClassNameImpl
Exception: ClassNameEndsWithException
Constants
- (final):
ALL CAPS WITH UNDERSCORES
Field name: capsAfterFirstWord.
name must be meaningful outside of context
IDIOMATIC METHODS: Are names compliant with the following rules?
- yes no comments
Method name: capsAfterFirstWord
Local variables: capsAfterFirstWord.
Name may be short (e.g., i for an integer) if scope of declaration and use is less than 30 lines.
Factory method for X: newX
Converter to X: toX
Getter for attribute x: getX();
Setter for attribute x: void setX

<!-- p.369 -->
- Checklists

#### Java Checklist: Level 2 inspection (comprehensive review in context)
FEATURES (where to look and how to check):
- Item (what to check)
DATA STRUCTURE CLASSES: Are the following require-
- yes no comments ments satisfied?
- The class keeps a design secret
- The substitution principle is respected: Instance of class can be used in any context allowing instance of superclass or interface
- Methods are correctly classified as constructors, modifiers, and ob- servers
- There is an abstract model for understanding behavior
- The structural invariants are documented
FUNCTIONAL (STATELESS) CLASSES: Are the following
- yes no comments requirements satisfied?
- The substitution principle is respected: Instance of class can be used in any context allowing instance of superclass or interface
METHODS: Are the following requirements satisfied?
- yes no comments
- The method semantics are consistent with similarly named meth- ods. For example, a "put" method should be semantically consistent with "put" methods in standard data structure libraries
- Usage examples are provided for nontrivial methods
FIELDS: Are the following requirements satisfied?
- yes no comments
- The field is necessary (cannot be a method-local variable)
- Visibility is protected or private, or there is an adequate and docu- mented rationale for public access
- Comment describes the purpose and interpretation of the field
- Any constraints or invariants are documented in either field or class comment header
DESIGN DECISIONS: Are the following requirements satis-
- yes no comments fied?
- Each design decision is hidden in one class or a minimum number of closely related and co-located classes
- Classes encapsulating a design decision do not unnecessarily de- pend on other design decisions
- Adequate usage examples are provided, particularly of idiomatic sequences of method calls
- Design patterns are used and referenced where appropriate
- If a pattern is referenced: The code corresponds to the documented pattern

<!-- p.370 -->
Inspection violations. For example, the inspectors may indicate which file headers do not contain all the required information and which information is missing. Comments can also be added when the inspectors do not identify violations, to clarify the performed checks.
For example, the inspectors may indicate that they have not been able to check if the maintainer indicated in the header is still a member of the staff of that project.
- Checklists should not include items that can be more cost-effectively checked with automated test or analysis techniques. For example, the checklist at page 346 does not include checks for presence in the file header of file title, control identifier, copyright statement and list of classes, since such information is added automatically and thus does not require manual checks. On the other hand, it asks the inspector to verify the presence of references to the author and maintainer and of cross reference to the corresponding design entities, since this checklist is used in a context where such information is not inserted automatically. When adopting an environment that automatically updates author and maintainer information and checks cross references to design entities, we may remove the corresponding checks from the checklist, and increase the amount of code that can be inspected in a session, or add new checks for reducing different problems experienced in new projects.
- Properties should be as objective and unambiguous as possible. Complete independence from subjective judgment may not be possible, but must be pursued. For example broad properties like "Comments are complete?" or "Comments are well written?" ask for a subjective judgment, and raise useless and contentious discussions among inspectors and the authors of an artifact undergoing inspection. Checklist items like "Brief comment on each import with the exception of standard set: java.io.*, java.util.*" or
"One sentence summary of class functionality" address the same purpose more effectively.
- Items should also be easy to understand. The excerpts in the sidebars on pages
346 and 347 list items to be checked, but for each item, the checklist should provide a description, motivations, and examples. Figure 18.1 shows a complete description of one of the items of the sidebars.
- Checking for presence of comments is easy to automate, but checking contents for meaning and usefulness is apt to require human judgment. For example, we can easily automate a check that there is a comment for each import section or class, but we cannot automatically check that the comment is meaningful and properly summarizes the need for the import section or the functionality of the class.
- Descriptions, motivations and examples may be lengthy, and displaying them directly in the checklist reduces an inspector's ability to quickly scan through the checklist to identify items relevant to each feature under review. Therefore, explanatory material is typically provided separately, linked to the inspection checklist by reference (e.g., a page number for printed documentation or a hyperlink in a Web-based display).
Inexperienced inspectors and teams reviewing complex items may access the details to resolve questions and controversies that arise during inspection, but frequency of reference declines with experience.
- Checklists can be used in many different contexts. The sidebar on page 350 shows an excerpt of a checklist for comprehensive review of test plans. That checklist assumes that the document includes a standard set of sections, whose presence can be easily checked automatically, and is suited for experienced testers.

<!-- p.371 -->
- Checklists
Ref. Checklist D1A, page 1/1.
FEATURE: CLASS DECLARATION: Are the following requirements satisfied?
ITEM: The visibility of the Class is consistent with the design document
Detailed checklist item reference:
Description: The fields and methods exported by a class must correspond to those in the specification, which may be in the form of a UML diagram. If the class specializes another class, method header comments must specify where superclass methods are overridden or overloaded. Overloading or overriding methods must be semantically consistent with ancestor methods. Additional public utility or convenience methods may be provided if well documented in the implementation.
The class name should be identical to the name of the class in the specifying document, for ease of reference. Names of methods and fields may differ from those in the specifying document, provided header comments (class header comments for public fields, method header comments for public methods) provide an explicit mapping of implementation names to specification names. Order and grouping of fields and methods need not follow the order and grouping in the specifying document.
Motivations: Clear correspondence of elements of the implementation to elements of the specification facilitates maintenance and reduces integration faults. If significant deviations are needed (e.g., renaming a class or omitting or changing a public method signature), these are design revisions that should be discussed and reflected in the specifying document.
Examples: The code implementing the following UML specification of class CompositeItem should export fields and methods corresponding to the fields of the specification of class
CompositeItem and its ancestor class LineItem. Implementations that use different names for some fields or methods or that do not redefine method getUnitPrice in class CompositeItem are acceptable if properly documented. Similarly, implementations that export an additional method compare that specializes the default method equal to aid test oracle generation is acceptable.
- LineItem
- +sku : string
- +units : integer
- +validItem() : boolean
- +getUnitPrice() : integer
- +getExtendedPrice() : integer
- +getHeightCm() : integer
- +getWidthCm() : integer
- +getDepthCm() : integer
- +getWeightGm() : integer
- CompositeItem
- +parts : Vector
- +getUnitPrice() : integer
- Figure 18.1: Detailed description referenced by a checklist item.

<!-- p.372 -->
Inspection

#### TEST PLAN CHECKLIST: Comprehensive review in context
FEATURES (where to look and how to check):
Item (what to check)
ITEMS TO BE TESTED OR ANALYZED: For each item, does the
- yes no comments plan include:
A reference to the specification for the item
A reference to installation procedures for the item, if any
TEST AND ANALYSIS APPROACH: Are the following requirements
- yes no comments satisfied?
The test and analysis techniques to be applied are cost-effective for items of this type
The test and analysis techniques to be applied cover the relevant properties cost-effectively
The description is sufficiently detailed to identify major tasks and estimate time and resources.
PASS/FAIL CRITERIA: Are the following requirements satisfied?
- yes no comments
The criteria clearly indicate the pass/fail conditions
The criteria are consistent with quality standards specified in the test and analysis strategy
SUSPEND/RESUME CRITERIA: Are the following requirements
- yes no comments satisfied?
The criteria clearly indicate threshold conditions for suspending test and analysis due to excessive defects
The criteria clearly indicate conditions for resuming test and analysis after suspension and rework
RISKS AND CONTINGENCIES: Are the following risks addressed?
- yes no comments
Personnel risks (loss or unavailability of qualified staff)
Technology risks
Schedule risks
Development risks
Execution risks
Risks from critical requirements
CONTINGENCY PLAN: Are the following requirements satisfied?
- yes no comments
Each identified risk is adequately considered in the contingency plan
TASK AND SCHEDULE: Are the following requirements satisfied?
- yes no comments
The tasks cover all aspects that ought to be tested
The description of the tasks is complete
The relations among tasks are complete and consistent
Resource allocation and constraints are adequate
The schedule satisfies all milestones
Critical paths are minimized

<!-- p.373 -->
- Pair Programming

#### Pair Programming
Pair programming is a practice associated with agile processes, particularly Extreme
Programming (XP).2 It can be viewed as a variation on program inspection. Two programmers work side-by-side at a computer, continuously collaborating on the same code. The two programmers alternate at the keyboard: While one programmer types new code, the other reviews and inspects the newly typed code. The programmer who is free from typing duties has more time for thinking about design and coding alternatives, evaluating the impact of design decisions, and checking for discrepancies with coding rules. In short, while the code is being written, the programmer who is not typing inspects the work of the other programmer, highlights possible problems and discusses alternative solutions. Thus, pair programming merges coding and inspection activities, eliminating the gap between classic coding and inspection phases.
In pair programming, the inspection activities are not driven by checklists, but are based on shared programming practice and style. Programmers frequently alternate roles, both at a fine grain (inspector and coder) and more generally in working on different parts of the code. Software components are not "owned" by individual programmers, but are the collective responsibility of the team.
The practice of inspection requires an attitude toward the inspected artifacts as public documents that must conform to group standards and norms. Pair programming makes a shared style and norms a collective asset of the development team. Ideally, this should result in an attitude known as egoless programming, in which criticism of artifacts is not regarded as criticism of the authors of those artifacts.
Pair programming is tied to a number of other practices that facilitate teamwork and concentration. As in conventional inspection, fatigue limits the amount of time that a pair can work together effectively, so joint activities are interleaved with pauses and individual activities that may occupy up to half the total programming time. In addition, in the XP approach, pair programming is to be carried out in normal (8hour) work days, without excessive overtime and without severe or unrealistic schedule pressure. It has been observed that longer work days and working weekends do not improve productivity when extended beyond an occasional, brief "crunch" period, as concentration waivers and developers spend more time on unproductive activities.
Also as in conventional inspection, a constructive attitude must be nurtured for effective pair programming. In the classical group inspection process, the meeting convener acts as a mediator to keep comments constructive and avoid debates in which an author defends decisions that have been called into question. Since there is no mediator in pair programming, responsibility for an open, nonpersonal and nondefensive discussion of decisions and alternatives falls to the programmers themselves. Alternation of roles in pair programming emphasizes shared ownership of the artifact and discussion on the merits rather than on the basis of authority.
A superficial analysis of pair programming would suggest that using two programmers instead of one should halve productivity. The empirical evidence available so far suggests compensating effects of better use of time, better design choices and earlier detection of defects leading to less time lost to rework and overall better quality.
2For additional details on XP see the sidebar on page 381 in Chapter 20.

<!-- p.374 -->
Inspection

#### Open Research Issues
Active research topics in software inspection include adapting and extending inspection techniques for particular artifacts (e.g., object-oriented program code, specifications of real-time systems), automation to support inspection (e.g., remote and asynchronous inspections), and variations on process and procedures. Software inspection research is characterized by an emphasis on empirical research methods, including classic controlled experiments.
- The most valuable empirical studies do not merely report on whether practice A is more or less effective than practice B, but rather help build up a more fundamental model of how each practice works. In other words, the empirical research that will matter in the long term is theory-based. Empirical research that addresses smaller questions (e.g., the effect of varying some small part of practice A) is likely to have more lasting value, as it reveals something about a principle that can be applied not only to A and to B but, at some future time, to a new practice C, and over the long term contributes to a coherent theory.
- We have tried to indicate where some characteristics of effective inspection seem to cut across the particular inspection and review practices in use today, suggesting principles that will be equally important in variations on these approaches and on future approaches to inspection and review. To the extent that a body of general principles for designing inspection processes does develop, it will almost certainly draw from cognitive and social psychology and from management as well as from software engineering research.
- Inspection techniques have an irreducible core of manual effort (otherwise they are reclassified as program analysis), but that does not mean that automated tools are irrelevant. Previous research on automated support for inspection has included tools to bring appropriate information quickly to hand (e.g., displaying the portions of an inspection checklist relevant to each portion of a program code as it is being inspected), supporting same-time and asynchronous meetings at a distance, and providing richer information about the artifact being inspected through static analyses. We expect research on tool support for inspection and review to continue alongside development of approaches to inspection and better understanding of the basic principles of inspection processes.

#### Further Reading
The classic group inspection process is known as Fagan inspections and is described by
Fagan [Fag86]. Industrial experience with software inspections in a large software development project is described by Russell [Rus91] and by Grady and van Slack [GS94].
Gilb and Graham [GG93] is a widely used guidebook for applying software inspection.
- Parnas and Weiss [PW85, HW01] describe a variant process designed to ensure that every participant in the review process is actively engaged; it is a good example of interplay between the technical and social aspects of a process. Knight and Myers' phased inspections [KM93] are an attempt to make a more cost-effective deployment of personnel in inspections, and they also suggest ways in which automation can be

<!-- p.375 -->
- Pair Programming harnessed to improve efficiency. Perpich et al. [PPP+97] describe automation to facilitate asynchronous inspection, as an approach to reducing the impact of inspection on time-to-market.
There is a large research literature on empirical evaluation of the classic group inspection and variations; Dunsmore, Roper, and Wood [DRW03] and Porter and Johnson [PJ97] are notable examples. While there is a rapidly growing literature on empirical evaluation of pair programming as a pedagogical method, empirical evaluations of pair programming in industry are (so far) fewer and decidedly mixed. Hulkko and
Abrahamsson [HA05] found no empirical support for common claims of effectiveness and efficiency. Sauer et al. [SJLY00] lay out a behavioral science research program for determining what makes inspection more or less effective and provide an excellent survey of relevant research results up to 2000, with suggestions for practical improvements based on those results.

#### Related Topics
Simple and repetitive checks can sometimes be replaced by automated analyses. Chapter 19 presents automated analysis techniques, while Chapter 23 discusses automatization problems.

#### Exercises
18.1. Your organization, which develops personal training monitors for runners and cyclists, has a software development team split between offices in Milan, Italy, and Eugene, Oregon. Team member roles (developers, test designers, technical writers, etc.) are fairly evenly distributed between locations, but some technical expertise is concentrated in one location or another. Expertise in mapping and geographic information systems, for example, is concentrated mainly in Eugene, and expertise in device communication and GPS hardware mainly in Milan. You are considering whether to organize inspection of requirements specifications, design documents, and program code primarily on a local, face-to-face basis, or distributed with teleconference and asynchronous communication support between sites. What are some of the potential advantages and pitfalls of each choice?
18.2. You have been asked to prepare a pilot study to measure the potential costs and benefits of inspection in your organization. You are faced with several questions in the design of this pilot study. Discuss these two:
- (a) What specific costs-and-benefits will you try to measure? How might you measure and compare them?
- (b) You could make cost-and-benefit comparisons within a single project (e.g., inspecting some documents and artifacts but not others), or you could com- pare two fairly similar ongoing projects, using inspection in one but not the other. What are the advantages and disadvantages of each approach?

<!-- p.376 -->
Inspection
18.3. Automated analysis should substitute for inspection where it is more cost-effective.
- How would you evaluate the cost of inspection and analysis to decide whether to substitute an analysis tool for a particular set of checklist items?
18.4. Inspection does not require tools but may benefit from tool support. Indicate
- three tools that you think can reduce human effort and increase inspectors' pro- ductivity. List tools in order of importance with respect to effort saving, explain why you ranked those tools highest, and indicate the conditions under which each tool may be particularly effective.
18.5. In classic inspection, some inspectors may remain silent and may not actively
- participate in the inspection meeting. How would you modify inspection meet- ings to foster active participation of all inspectors?
