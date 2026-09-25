# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Phần đầu sách: Front matter

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 1–32 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.1 -->

<!-- p.2 -->

### SOFTWARE TESTING

### AND QUALITY

### ASSURANCE

#### Theory and Practice

#### KSHIRASAGAR NAIK
Department of Electrical and Computer Engineering
University of Waterloo, Waterloo

#### PRIYADARSHI TRIPATHY
NEC Laboratories America, Inc.

#### A JOHN WILEY & SONS, INC., PUBLICATION

<!-- p.3 -->

#### SOFTWARE TESTING

#### AND QUALITY

#### ASSURANCE

<!-- p.4 -->

<!-- p.5 -->

### SOFTWARE TESTING

### AND QUALITY

### ASSURANCE

#### Theory and Practice

#### KSHIRASAGAR NAIK
Department of Electrical and Computer Engineering
University of Waterloo, Waterloo

#### PRIYADARSHI TRIPATHY
NEC Laboratories America, Inc.

#### A JOHN WILEY & SONS, INC., PUBLICATION

<!-- p.6 -->
Copyright © 2008 by John Wiley & Sons, Inc. All rights reserved.
Published by John Wiley & Sons, Inc., Hoboken, New Jersey
Published simultaneously in Canada
No part of this publication may be reproduced, stored in a retrieval system, or transmitted in any form or by any means, electronic, mechanical, photocopying, recording, scanning, or otherwise, except as permitted under Section 107 or 108 of the 1976 United States Copyright Act, without either the prior written permission of the Publisher, or authorization through payment of the appropriate per-copy fee to the Copyright Clearance Center, Inc., 222 Rosewood Drive, Danvers, MA 01923, (978) 750-8400, fax (978) 750-4470, or on the web at www.copyright.com. Requests to the Publisher for permission should be addressed to the Permissions Department, John Wiley & Sons, Inc., 111 River Street,
Hoboken, NJ 07030, (201) 748-6011, fax (201) 748-6008, or online at http://www.wiley.com/go/permission.
Limit of Liability/Disclaimer of Warranty: While the publisher and author have used their best efforts in preparing this book, they make no representations or warranties with respect to the accuracy or completeness of the contents of this book and specifically disclaim any implied warranties of merchantability or fitness for a particular purpose. No warranty may be created or extended by sales representatives or written sales materials. The advice and strategies contained herein may not be suitable for your situation. You should consult with a professional where appropriate. Neither the publisher nor author shall be liable for any loss of profit or any other commercial damages, including but not limited to special, incidental, consequential, or other damages.
For general information on our other products and services or for technical support, please contact our
Customer Care Department within the United States at (800) 762-2974, outside the United States at (317) 572-3993 or fax (317) 572-4002.
Wiley also publishes its books in a variety of electronic formats. Some content that appears in print may not be available in electronic formats. For more information about Wiley products, visit our web site at www.wiley.com.
Library of Congress Cataloging-in-Publication Data:
Naik, Kshirasagar, 1959–
Software testing and quality assurance / Kshirasagar Naik and Priyadarshi Tripathy.
- p. cm.
Includes bibliographical references and index.
ISBN 978-0-471-78911-6 (cloth)
- Computer software—Testing. 2.
- Computer software—Quality control. I. Tripathy,
Piyu, 1958–II. Title.
QA76.76.T48N35 2008
005.14—dc22
Printed in the United States of America

<!-- p.7 -->

#### To our parents

#### Sukru and Teva Naik

#### Kunjabihari and Surekha Tripathy

<!-- p.8 -->

<!-- p.9 -->

#### CONTENTS
Preface
- xvii
List of Figures
- xxi
List of Tables
- xxvii
- BASIC CONCEPTS AND PRELIMINARIES
- Quality Revolution
- Software Quality
- Role of Testing
- Verification and Validation
- Failure, Error, Fault, and Defect
- Notion of Software Reliability
- Objectives of Testing
- What Is a Test Case?
- Expected Outcome
- Concept of Complete Testing
- Central Issue in Testing
- Testing Activities
- Test Levels
- Sources of Information for Test Case Selection
- White-Box and Black-Box Testing
- Test Planning and Design
- Monitoring and Measuring Test Execution
- Test Tools and Automation
- Test Team Organization and Management
- Outline of Book
- References
- Exercises
- THEORY OF PROGRAM TESTING
- Basic Concepts in Testing Theory
- Theory of Goodenough and Gerhart
- Fundamental Concepts
- Theory of Testing
- Program Errors
- Conditions for Reliability
- Drawbacks of Theory
- Theory of Weyuker and Ostrand

**vii**

<!-- p.10 -->

**viii**
- CONTENTS
- Theory of Gourlay
- Few Definitions
- Power of Test Methods
- Adequacy of Testing
- Limitations of Testing
- Summary
- Literature Review
- References
- Exercises
- UNIT TESTING
- Concept of Unit Testing
- Static Unit Testing
- Defect Prevention
- Dynamic Unit Testing
- Mutation Testing
- Debugging
- Unit Testing in eXtreme Programming
- JUnit: Framework for Unit Testing
- Tools for Unit Testing
- Summary
- Literature Review
- References
- Exercises
- CONTROL FLOW TESTING
- Basic Idea
- Outline of Control Flow Testing
- Control Flow Graph
- Paths in a Control Flow Graph
- Path Selection Criteria
- All-Path Coverage Criterion
- Statement Coverage Criterion
- Branch Coverage Criterion
- Predicate Coverage Criterion
- Generating Test Input
- Examples of Test Data Selection
- Containing Infeasible Paths
- Summary
- Literature Review
- References
- Exercises
- DATA FLOW TESTING
- General Idea
- Data Flow Anomaly
- Overview of Dynamic Data Flow Testing
- Data Flow Graph

<!-- p.11 -->

**ix**
- CONTENTS
- Data Flow Terms
- Data Flow Testing Criteria
- Comparison of Data Flow Test Selection Criteria
- Feasible Paths and Test Selection Criteria
- Comparison of Testing Techniques
- Summary
- Literature Review
- References
- Exercises
- DOMAIN TESTING
- Domain Error
- Testing for Domain Errors
- Sources of Domains
- Types of Domain Errors
- ON and OFF Points
- Test Selection Criterion
- Summary
- Literature Review
- References
- Exercises
- SYSTEM INTEGRATION TESTING
- Concept of Integration Testing
- Different Types of Interfaces and Interface Errors
- Granularity of System Integration Testing
- System Integration Techniques
- Incremental
- Top Down
- Bottom Up
- Sandwich and Big Bang
- Software and Hardware Integration
- Hardware Design Verification Tests
- Hardware and Software Compatibility Matrix
- Test Plan for System Integration
- Off-the-Shelf Component Integration
- Off-the-Shelf Component Testing
- Built-in Testing
- Summary
- Literature Review
- References
- Exercises
- SYSTEM TEST CATEGORIES
- Taxonomy of System Tests
- Basic Tests
- Boot Tests
- Upgrade/Downgrade Tests

<!-- p.12 -->

**x**
- CONTENTS
- Light Emitting Diode Tests
- Diagnostic Tests
- Command Line Interface Tests
- Functionality Tests
- Communication Systems Tests
- Module Tests
- Logging and Tracing Tests
- Element Management Systems Tests
- Management Information Base Tests
- Graphical User Interface Tests
- Security Tests
- Feature Tests
- Robustness Tests
- Boundary Value Tests
- Power Cycling Tests
- On-Line Insertion and Removal Tests
- High-Availability Tests
- Degraded Node Tests
- Interoperability Tests
- Performance Tests
- Scalability Tests
- Stress Tests
- Load and Stability Tests
- Reliability Tests
- Regression Tests
- Documentation Tests
- Regulatory Tests
- Summary
- Literature Review
- References
- Exercises
- FUNCTIONAL TESTING
- Functional Testing Concepts of Howden
- Different Types of Variables
- Test Vector
- Testing a Function in Context
- Complexity of Applying Functional Testing
- Pairwise Testing
- Orthogonal Array
- In Parameter Order
- Equivalence Class Partitioning
- Boundary Value Analysis
- Decision Tables
- Random Testing
- Error Guessing
- Category Partition
- Summary

<!-- p.13 -->

**xi**
- CONTENTS
- Literature Review
- References
- Exercises
- TEST GENERATION FROM FSM MODELS
- State-Oriented Model
- Points of Control and Observation
- Finite-State Machine
- Test Generation from an FSM
- Transition Tour Method
- Testing with State Verification
- Unique Input–Output Sequence
- Distinguishing Sequence
- Characterizing Sequence
- Test Architectures
- 10.10.1 Local Architecture
- 10.10.2 Distributed Architecture
- 10.10.3 Coordinated Architecture
- 10.10.4 Remote Architecture
- Testing and Test Control Notation Version 3 (TTCN-3)
- 10.11.1 Module
- 10.11.2 Data Declarations
- 10.11.3 Ports and Components
- 10.11.4 Test Case Verdicts
- 10.11.5 Test Case
- Extended FSMs
- Test Generation from EFSM Models
- Additional Coverage Criteria for System Testing
- Summary
- Literature Review
- References
- Exercises
- SYSTEM TEST DESIGN
- Test Design Factors
- Requirement Identification
- Characteristics of Testable Requirements
- Test Objective Identification
- Example
- Modeling a Test Design Process
- Modeling Test Results
- Test Design Preparedness Metrics
- Test Case Design Effectiveness
- Summary
- Literature Review
- References
- Exercises

<!-- p.14 -->

**xii**
- CONTENTS
- SYSTEM TEST PLANNING AND AUTOMATION
- Structure of a System Test Plan
- Introduction and Feature Description
- Assumptions
- Test Approach
- Test Suite Structure
- Test Environment
- Test Execution Strategy
- Multicycle System Test Strategy
- Characterization of Test Cycles
- Preparing for First Test Cycle
- Selecting Test Cases for Final Test Cycle
- Prioritization of Test Cases
- Details of Three Test Cycles
- Test Effort Estimation
- Number of Test Cases
- Test Case Creation Effort
- Test Case Execution Effort
- Scheduling and Test Milestones
- System Test Automation
- Evaluation and Selection of Test Automation Tools
- Test Selection Guidelines for Automation
- Characteristics of Automated Test Cases
- Structure of an Automated Test Case
- Test Automation Infrastructure
- Summary
- Literature Review
- References
- Exercises
- SYSTEM TEST EXECUTION
- Basic Ideas
- Modeling Defects
- Preparedness to Start System Testing
- Metrics for Tracking System Test
- Metrics for Monitoring Test Execution
- Test Execution Metric Examples
- Metrics for Monitoring Defect Reports
- Defect Report Metric Examples
- Orthogonal Defect Classification
- Defect Causal Analysis
- Beta Testing
- First Customer Shipment
- System Test Report
- Product Sustaining
- Measuring Test Effectiveness
- Summary
- Literature Review

<!-- p.15 -->

**xiii**
- CONTENTS
- References
- Exercises
- ACCEPTANCE TESTING
- Types of Acceptance Testing
- Acceptance Criteria
- Selection of Acceptance Criteria
- Acceptance Test Plan
- Acceptance Test Execution
- Acceptance Test Report
- Acceptance Testing in eXtreme Programming
- Summary
- Literature Review
- References
- Exercises
- SOFTWARE RELIABILITY
- What Is Reliability?
- Fault and Failure
- Time
- Time Interval between Failures
- Counting Failures in Periodic Intervals
- Failure Intensity
- Definitions of Software Reliability
- First Definition of Software Reliability
- Second Definition of Software Reliability
- Comparing the Definitions of Software Reliability
- Factors Influencing Software Reliability
- Applications of Software Reliability
- Comparison of Software Engineering Technologies
- Measuring the Progress of System Testing
- Controlling the System in Operation
- Better Insight into Software Development Process
- Operational Profiles
- Operation
- Representation of Operational Profile
- Reliability Models
- Summary
- Literature Review
- References
- Exercises
- TEST TEAM ORGANIZATION
- Test Groups
- Integration Test Group
- System Test Group
- Software Quality Assurance Group
- System Test Team Hierarchy

<!-- p.16 -->

**xiv**
- CONTENTS
- Effective Staffing of Test Engineers
- Recruiting Test Engineers
- Job Requisition
- Job Profiling
- Screening Resumes
- Coordinating an Interview Team
- Interviewing
- Making a Decision
- Retaining Test Engineers
- Career Path
- Training
- Reward System
- Team Building
- Expectations
- Consistency
- Information Sharing
- Standardization
- Test Environments
- Recognitions
- Summary
- Literature Review
- References
- Exercises
- SOFTWARE QUALITY
- Five Views of Software Quality
- McCall's Quality Factors and Criteria
- Quality Factors
- Quality Criteria
- Relationship between Quality Factors and Criteria
- Quality Metrics
- ISO 9126 Quality Characteristics
- ISO 9000:2000 Software Quality Standard
- ISO 9000:2000 Fundamentals
- ISO 9001:2000 Requirements
- Summary
- Literature Review
- References
- Exercises
- MATURITY MODELS
- Basic Idea in Software Process
- Capability Maturity Model
- CMM Architecture
- Five Levels of Maturity and Key Process Areas
- Common Features of Key Practices
- Application of CMM
- Capability Maturity Model Integration (CMMI)

<!-- p.17 -->

**xv**
- CONTENTS
- Test Process Improvement
- Testing Maturity Model
- Summary
- Literature Review
- References
- Exercises
GLOSSARY
INDEX

<!-- p.18 -->

<!-- p.19 -->

#### PREFACE
- karmany eva dhikaras te; ma phalesu kadachana; ma karmaphalahetur bhur; ma te sango stv akarmani.
- Your right is to work only; but never to the fruits thereof; may you not be motivated by the fruits of actions; nor let your attachment to be towards inaction.
- — Bhagavad Gita
We have been witnessing tremendous growth in the software industry over the past
25 years. Software applications have proliferated from the original data processing and scientific computing domains into our daily lives in such a way that we do not realize that some kind of software executes when we do even something ordinary, such as making a phone call, starting a car, turning on a microwave oven, and making a debit card payment. The processes for producing software must meet two broad challenges. First, the processes must produce low-cost software in a short time so that corporations can stay competitive. Second, the processes must produce usable, dependable, and safe software; these attributes are commonly known as quality attributes. Software quality impacts a number of important factors in our daily lives, such as economy, personal and national security, health, and safety.
- Twenty-five years ago, testing accounted for about 50% of the total time and more than 50% of the total money expended in a software development project—and, the same is still true today. Those days the software industry was a much smaller one, and academia offered a single, comprehensive course entitled
Software Engineering to educate undergraduate students in the nuts and bolts of software development. Although software testing has been a part of the classical software engineering literature for decades, the subject is seldom incorporated into the mainstream undergraduate curriculum. A few universities have started offering an option in software engineering comprising three specialized courses, namely,
Requirements Specification, Software Design, and Testing and Quality Assurance.
In addition, some universities have introduced full undergraduate and graduate degree programs in software engineering.
- Considering the impact of software quality, or the lack thereof, we observe that software testing education has not received its due place. Ideally, research should lead to the development of tools and methodologies to produce low-cost, high-quality software, and students should be educated in the testing fundamentals.
In other words, software testing research should not be solely academic in nature but must strive to be practical for industry consumers. However, in practice, there

**xvii**

<!-- p.20 -->

**xviii**
- PREFACE is a large gap between the testing skills needed in the industry and what are taught and researched in the universities.
- Our goal is to provide the students and the teachers with a set of well-rounded educational materials covering the fundamental developments in testing theory and common testing practices in the industry. We intend to provide the students with the
"big picture" of testing and quality assurance, because software quality concepts are quite broad. There are different kinds of software systems with their own intricate characteristics. We have not tried to specifically address their testing challenges.
Instead, we have presented testing theory and practice as broad stepping stones which will enable the students to understand and develop testing practices for more complex systems.
- We decided to write this book based on our teaching and industrial experiences in software testing and quality assurance. For the past 15 years, Sagar has been teaching software engineering and software testing on a regular basis, whereas
Piyu has been performing hands-on testing and managing test groups for testing routers, switches, wireless data networks, storage networks, and intrusion prevention appliances. Our experiences have helped us in selecting and structuring the contents of this book to make it suitable as a textbook.

#### Who Should Read This Book?
We have written this book to introduce students and software professionals to the fundamental ideas in testing theory, testing techniques, testing practices, and quality assurance. Undergraduate students in software engineering, computer science, and computer engineering with no prior experience in the software industry will be introduced to the subject matter in a step-by-step manner. Practitioners too will benefit from the structured presentation and comprehensive nature of the materials.
Graduate students can use the book as a reference resource. After reading the whole book, the reader will have a thorough understanding of the following topics:
- Fundamentals of testing theory and concepts
- Practices that support the production of quality software
- Software testing techniques
- Life-cycle models of requirements, defects, test cases, and test results
- Process models for unit, integration, system, and acceptance testing
- Building test teams, including recruiting and retaining test engineers
- Quality models, capability maturity model, testing maturity model, and test process improvement model

#### How Should This Book be Read?
The purpose of this book is to teach how to do software testing. We present some essential background material in Chapter 1 and save the enunciation of software

<!-- p.21 -->

**xix**
- PREFACE quality questions to a later part of the book. It is difficult to intelligently discuss for beginners what software quality means until one has a firm sense of what software testing does. However, practitioners with much testing experience can jump to
Chapter 17, entitled "Software Quality," immediately after Chapter 1.
- There are three different ways to read this book depending upon someone's interest. First, those who are exclusively interested in software testing concepts and want to apply the ideas should read Chapter 1 ("Basic Concepts and Preliminaries"),
Chapter 3 ("Unit Testing"), Chapter 7 ("System Integration Testing"), and Chapters
8–14, related to system-level testing. Second, test managers interested in improving the test effectiveness of their teams can read Chapters 1, 3, 7, 8–14, 16 ("Test
Team Organization"), 17 ("Software Quality"), and 18 ("Maturity Models"). Third, beginners should read the book from cover to cover.

#### Notes for Instructors
The book can be used as a text in an introductory course in software testing and quality assurance. One of the authors used the contents of this book in an undergraduate course entitled Software Testing and Quality Assurance for several years at the University of Waterloo. An introductory course in software testing can cover selected sections from most of the chapters except Chapter 16. For a course with more emphasis on testing techniques than on processes, we recommend to choose
Chapters 1 ("Basic Concepts and Preliminaries") to 15 ("Software Reliability").
When used as a supplementary text in a software engineering course, selected portions from the following chapters can help students imbibe the essential concepts in software testing:
- Chapter 1: Basic Concepts and Preliminaries
- Chapter 3: Unit Testing
- Chapter 7: System Integration Testing
- Chapter 8: System Test Category
- Chapter 14: Acceptance Testing
Supplementary materials for instructors are available at the following Wiley website: http:/www.wiley.com/sagar.

#### Acknowledgments
In preparing this book, we received much support from many people, including the publisher, our family members, and our friends and colleagues. The support has been in many different forms. First, we would like to thank our editors, namely,
Anastasia Wasko, Val Moliere, Whitney A. Lesch, Paul Petralia, and Danielle
Lacourciere who gave us much professional guidance and patiently answered our various queries. Our friend Dr. Alok Patnaik read the whole draft and made numerous suggestions to improve the presentation quality of the book; we thank him for

<!-- p.22 -->

**xx**
- PREFACE all his effort and encouragement. The second author, Piyu Tripathy, would like to thank his former colleagues at Nortel Networks, Cisco Systems, and Airvana Inc., and present colleagues at NEC Laboratories America.
- Finally, the support of our parents, parents-in-law, and partners deserve a special mention. I, Piyu Tripathy, would like to thank my dear wife Leena, who has taken many household and family duties off my hands to give me time that I needed to write this book. And I, Sagar Naik, would like to thank my loving wife
Alaka for her invaluable support and for always being there for me. I would also like to thank my charming daughters, Monisha and Sameeksha, and exciting son,
Siddharth, for their understanding while I am writing this book. I am grateful to my elder brother, Gajapati Naik, for all his support. We are very pleased that now we have more time for our families and friends.
- Kshirasagar Naik
- University of Waterloo
- Waterloo
- Priyadarshi Tripathy
- NEC Laboratories America, Inc.
- Princeton

<!-- p.23 -->

#### LIST OF FIGURES
- Shewhart cycle
- Ishikawa diagram
- Examples of basic test cases
- Example of a test case with a sequence of < input, expected outcome >
- Subset of the input domain exercising a subset of the program behavior
- Different activities in program testing
- Development and testing phases in the V model
- Regression testing at different software testing levels. (From ref. 41.
- © 2005 John Wiley & Sons.)
- Executing a program with a subset of the input domain
- Example of inappropriate path selection
- Different ways of comparing power of test methods: (a) produces all test cases produced by another method; (b) test sets have common elements.
- Context of applying test adequacy
- Steps in the code review process
- Dynamic unit test environment
- Test-first process in XP. (From ref. 24. © 2005 IEEE.)
- Sample pseudocode for performing unit testing
- The assertTrue() assertion throws an exception
- Example test suite
- Process of generating test input data for control flow testing
- Symbols in a CFG
- Function to open three files
- High-level CFG representation of openfiles(). The three nodes are numbered
- 1, 2, and 3.
- Detailed CFG representation of openfiles(). The numbers 1–21 are the nodes
- Function to compute average of selected integers in an array. This program is an adaptation of "Figure 2. A sample program" in ref. 10. (With permission from the Australian Computer Society.)
- A CFG representation of ReturnAverage(). Numbers 1–13 are the nodes.
- Dashed arrows represent the branches not covered by statement covering in
- Table 4.4
- Partial CFG with (a) OR operation and (b) AND operations
- Example of a path from Figure 4.7
- Path predicate for path in Figure 4.10
- Method in Java to explain symbolic substitution [11]
- Path predicate expression for path in Figure 4.10
- Another example of path from Figure 4.7
- Path predicate expression for path shown in Figure 4.14
- Input data satisfying constraints of Figure 4.13

**xxi**

<!-- p.24 -->

**xxii**
- LIST OF FIGURES
- Binary search routine
- Sequence of computations showing data flow anomaly
- State transition diagram of a program variable. (From ref. 2. © 1979 IEEE.)
- Definition and uses of variables
- Data flow graph of ReturnAverage() example
- Relationship among DF (data flow) testing criteria. (From ref. 4. © 1988
- IEEE.)
- Relationship among FDF (feasible data flow) testing criteria.
- (From ref. 4. © 1988 IEEE.)
- Limitation of different fault detection techniques
- Binary search routine
- Modified binary search routine
- Illustration of the concept of program domains
- A function to explain program domains
- Control flow graph representation of the function in Figure 6.2
- Domains obtained from interpreted predicates in Figure 6.3
- Predicates defining the TT domain in Figure 6.4
- ON and OFF points
- Boundary shift resulting in reduced domain (closed inequality)
- Boundary shift resulting in enlarged domain (closed inequality)
- Tilted boundary (closed inequality)
- Closure error (closed inequality)
- Boundary shift resulting in reduced domain (open inequality)
- Boundary shift resulting in enlarged domain (open inequality)
- Tilted boundary (open inequality)
- Closure error (open inequality)
- Equality border
- Domains D1, D2 and D3
- Module hierarchy with three levels and seven modules
- Top-down integration of modules A and B
- Top-down integration of modules A, B, and D
- Top-down integration of modules A, B, D, and C
- Top-down integration of modules A, B, C, D, and E
- Top-down integration of modules A, B, C, D, E, and F
- Top-down integration of modules A, B, C, D, E, F and G
- Bottom-up integration of modules E, F, and G
- Bottom-up integration of modules B, C, and D with E, F, and G
- Bottom-up integration of module A with all others
- Hardware ECO process
- Software ECO process
- Module hierarchy of software system
- Types of system tests
- Types of basic tests
- Types of functionality tests
- Types of robustness tests
- Typical 1xEV-DO radio access network. (Courtesy of Airvana, Inc.)
- Frequency selection box of Bluetooth specification
- Part of form ON479 of T1 general—2001, published by the CCRA

<!-- p.25 -->

**xxiii**
- LIST OF FIGURES
- Functionally related variables
- Function in context
- (a) Obtaining output values from an input vector and (b) obtaining an input vector from an output value in functional testing
- Functional testing in general
- System S with three input variables
- (a) Too many test inputs; (b) one input selected from each subdomain
- Gold standard oracle
- Parametric oracle
- Statistical oracle
- Spectrum of software systems
- Data-dominated systems
- Control-dominated systems
- FSM model of dual-boot laptop computer
- Interactions between system and its environment modeled as FSM
- PCOs on a telephone
- FSM model of a PBX
- FSM model of PBX
- Interaction of test sequence with SUT
- Derived test case from transition tour
- Conceptual model of test case with state verification
- Finite-state machine G1 (From ref. 5. © 1997 IEEE.)
- UIO tree for G1 in Figure 10.12. (From ref. 5. © 1997 IEEE.)
- Identification of UIO sequences on UIO tree of Figure 10.13
- Finite-state machine G2
- Distinguishing sequence tree for G2 in Figure 10.15
- FSM that does not possess distinguishing sequence. (From ref. 11. © 1994
- IEEE.)
- DS tree for FSM (Figure 10.17)
- Abstraction of N-entity in OSI reference architecture
- Abstract local test architecture
- Abstract external test architecture
- Local architecture
- Distributed architecture
- Coordinated architecture
- Remote architecture
- Structure of module in TTCN-3
- Definitions of two subtypes
- Parameterized template for constructing message to be sent
- Parameterized template for constructing message to be received
- Testing (a) square-root function (SRF) calculator and (b) port between tester and SRF calculator
- Defining port type
- Associating port with component
- Test case for testing SRF calculator
- Executing test case
- Comparison of state transitions of FSM and EFSM
- Controlled access to a door
- SDL/GR door control system

<!-- p.26 -->

**xxiv**
- LIST OF FIGURES
- Door control behavior specification
- Door control behavior specification
- Transition tour from door control system of Figures 10.38 and 10.39
- Testing door control system
- Output and input behavior obtained from transition tour of Figure 10.40
- Test behavior obtained by refining if part in Figure 10.42
- Test behavior that can receive unexpected events (derived from Figure 10.43)
- Core behavior of test case for testing door control system (derived from
- Figure 10.44)
- User interface of ATM
- Binding of buttons with user options
- Binding of buttons with cash amount
- FSM G
- FSM H
- FSM K
- Nondeterministic FSM
- State transition diagram of requirement
- Test suite structure
- Service interworking between FR and ATM services
- Transformation of FR to ATM cell
- FrAtm test suite structure
- State transition diagram of a test case
- State transition diagram of test case result
- Concept of cycle-based test execution strategy
- Gantt chart for FR–ATM service interworking test project
- Broad criteria of test automation tool evaluation
- Test selection guideline for automation
- Characteristics of automated test cases
- Six major steps in automated test case
- Components of a automation infrastructure
- State transition diagram representation of life cycle of defect
- Projected execution of test cases on weekly basis in cumulative chart form
- PAE metric of Bazooka (PE: projected execution; AE: actually executed) project
- Pareto diagram for defect distribution shown in Table 13.12
- Cause–effect diagram for DCA
- Relationship between MTTR, MTTF, and MTBF
- Graphical representation of operational profile of library information system
- Failure intensity λ as function of cumulative failure μ (λ0 = 9 failures per unit time, ν0 = 500 failures, θ = 0.0075)
- Failure intensity λ as function of execution time τ (λ0 = 9 failures per unit time, ν0 = 500 failures, θ = 0.0075)
- Cumulative failure μ as function of execution time τ (λ0 = 9 failures per unit time, ν0 = 500 failures, θ = 0.0075)
- Structure of test groups
- Structure of software quality assurance group
- System test team hierarchy
- Six phases of effective recruiting process

<!-- p.27 -->

**xxv**
- LIST OF FIGURES
- System test organization as part of development
- Relation between quality factors and quality criteria [6]
- ISO 9126 sample quality model refines standard's features into subcharacteristics. (From ref. 4. © 1996 IEEE.)
- CMM structure. (From ref. 3. © 2005 John Wiley & Sons.)
- SW-CMM maturity levels. (From ref. 3 © 2005 John Wiley & Sons.)
- Five-level structure of TMM. (From ref. 5. © 2003 Springer.)

<!-- p.28 -->

<!-- p.29 -->

#### LIST OF TABLES
- Hierarchy of System Documents
- Code Review Checklist
- McCabe Complexity Measure
- Examples of Path in CFG of Figure 4.7
- Input Domain of openfiles()
- Inputs and Paths in openfiles()
- Paths for Statement Coverage of CFG of Figure 4.7
- Paths for Branch Coverage of CFG of Figure 4.7
- Two Cases for Complete Statement and Branch Coverage of CFG of
- Figure 4.9a
- Interpretation of Path Predicate of Path in Figure 4.10
- Interpretation of Path Predicate of Path in Figure 4.14
- Test Data for Statement and Branch Coverage
- Def() and c-use() Sets of Nodes in Figure 5.4
- Predicates and p-use() Set of Edges in Figure 5.4
- Two Interpretations of Second if() Statement in Figure 6.2
- Detection of Boundary Shift Resulting in Reduced Domain
- (Closed Inequality)
- Detection of Boundary Shift Resulting in Enlarged Domain
- (Closed Inequality)
- Detection of Boundary Tilt (Closed Inequality)
- Detection of Closure Error (Closed Inequality)
- Detection of Boundary Shift Resulting in Reduced Domain (Open Inequality)
- Detection of Boundary Shift Resulting in Enlarged Domain (Open Inequality)
- Detection of Boundary Tilt (Open Inequality)
- Detection of Closure Error (Open Inequality)
- Check-in Request Form
- Example Software/Hardware Compatibility Matrix
- Framework for SIT Plan
- Framework for Entry Criteria to Start System Integration
- Framework for System Integration Exit Criteria
- EMS Functionalities
- Regulatory Approval Bodies of Different Countries
- Number of Special Values of Inputs to FBS Module of Figure 9.1
- Input and Output Domains of Functions of P in Figure 9.6
- Pairwise Test Cases for System S
- L4(23) Orthogonal Array
- Commonly Used Orthogonal Arrays
- Various Values That Need to Be Tested in Combinations

**xxvii**

<!-- p.30 -->

**xxviii**
- LIST OF TABLES
- L9(34) Orthogonal Array
- L9(34) Orthogonal Array after Mapping Factors
- Generated Test Cases after Mapping Left-Over Levels
- Generated Test Cases to Cover Each Equivalence Class
- Decision Table Comprising Set of Conditions and Effects
- Pay Calculation Decision Table with Values for Each Rule
- Pay Calculation Decision Table after Column Reduction
- Decision Table for Payment Calculation
- PCOs for Testing Telephone PBX
- Set of States in FSM of Figure 10.8
- Input and Output Sets in FSM of Figure 10.8
- Transition Tours Covering All States in Figure 10.8
- State Transitions Not Covered by Transition Tours of Table 10.4
- Transition Tours Covering All State Transitions in Figure 10.8
- UIO Sequences of Minimal Lengths Obtained from Figure 10.14
- Examples of State Blocks
- Outputs of FSM G2 in Response to Input Sequence 11 in Different States
- Output Sequences Generated by FSM of Figure 10.17 as Response to W1
- Output Sequences Generated by FSM of Figure 10.17 as Response to W2
- Test Sequences for State Transition (D, A, a/x) of FSM in Figure 10.17
- Coverage Matrix [Aij]
- Requirement Schema Field Summary
- Engineering Change Document Information
- Characteristics of Testable Functional Specifications
- Mapping of FR QoS Parameters to ATM QoS Parameters
- Test Case Schema Summary
- Test Suite Schema Summary
- Test Result Schema Summary
- Outline of System Test Plan
- Equipment Needed to be Procured
- Entry Criteria for First System Test Cycle
- Test Case Failure Counts to Initiate RCA in Test Cycle 1
- Test Case Failure Counts to Initiate RCA in Test Cycle 2
- Test Effort Estimation for FR–ATM PVC Service Interworking
- Form for Computing Unadjusted Function Point
- Factors Affecting Development Effort
- Empirical Relationship between Function Points and LOC
- Guidelines for Manual Test Case Creation Effort
- Guidelines for Manual Test Case Execution Effort
- Guidelines for Estimation of Effort to Manually Execute Regression
- Test Cases
- Benefits of Automated Testing
- States of Defect Modeled in Figure 13.1
- Defect Schema Summary Fields
- State Transitions to Five Possible Next States from Open State
- Outline of Test Execution Working Document
- EST Metric in Week 4 of Bazooka Project
- EST Metric in Bazooka Monitored on Weekly Basis

<!-- p.31 -->

**xxix**
- LIST OF TABLES
- DAR Metric for Stinger Project
- Weekly DRR Status for Stinger Test Project
- Weekly OD on Priority Basis for Stinger Test Project
- Weekly CD Observed by Different Groups for Stinger Test Project
- ARD Metric for Bayonet
- Sample Test Data of Chainsaw Test Project
- Framework for Beta Release Criteria
- Structure of Final System Test Report
- Scale for Defect Age
- Defect Injection versus Discovery on Project Boomerang
- Number of Defects Weighted by Defect Age on Project Boomerang
- ARD Metric for Test Project
- Scale for PhAge
- Outline of ATP
- ACC Document Information
- Structure of Acceptance Test Status Report
- Structure of Acceptance Test Summary Report
- Example of Operational Profile of Library Information System
- McCall's Quality Factors
- Categorization of McCall's Quality Factors
- McCall's Quality Criteria
- Requirements for Different Maturity Levels
- Test Maturity Matrix

<!-- p.32 -->
