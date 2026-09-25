# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Phần đầu sách: Front matter

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 1–24 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.1 -->

### Software Testing and Analysis:

### Process, Principles, and

### Techniques

<!-- p.2 -->

<!-- p.3 -->

### Software Testing and Analysis:

### Process, Principles, and

### Techniques

#### Mauro Pezz`e

#### Universit `a di Milano Bicocca

#### Michal Young

#### University of Oregon

<!-- p.4 -->
- Daniel Sayre
- PUBLISHER
- Lisa Wojcik
- SENIOR PRODUCTION EDITOR
- Lindsay Murdock
- EDITORIAL ASSISTANT
- Madelyn Lesure
- COVER DESIGNER
- Rick Fischer/Masterfile
- COVER PHOTO
- WILEY 200TH ANNIVERSARY LOGO DESIGN
- Richard J. Pacifico
- This book was typeset by the authors using pdfLATEXand printed and bound by Malloy Lithographing. The cover was printed by Phoenix Color Corp.
- This book is printed on acid free paper.
- ∞
Copyright c⃝2008 John Wiley & Sons, Inc. All rights reserved. No part of this publication may be reproduced, stored in a retrieval system or transmitted in any form or by any means, electronic, mechanical, photocopying, recording, scanning or otherwise, except as permitted under Sections 107 or 108 of the 1976 United States Copyright Act, without either the prior written permission of the Publisher, or authorization through payment of the appropriate per-copy fee to the Copyright Clearance Center, Inc. 222
Rosewood Drive, Danvers, MA 01923, website www.copyright.com. Requests to the
Publisher for permission should be addressed to the Permissions Department, John Wiley
& Sons, Inc., 111 River Street, Hoboken, NJ 07030-5774, (201) 748-6011, fax (201) 748-6008, website http://www.wiley.com/go/permissions.
To order books or for customer service please, call 1-800-CALL WILEY (225-5945).
- ISBN-13 978-0-471-45593-6
- Printed in the United States of America

<!-- p.5 -->

## Contents

**List of Figures**

**xi**

**List of Tables**

**xv**

#### I

#### Fundamentals of Test and Analysis

**Software Test and Analysis in a Nutshell**
- Engineering Processes and Verification
- Basic Questions . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- When Do Verification and Validation Start and End? . . . . . . . . .
- What Techniques Should Be Applied? . . . . . . . . . . . . . . . . .
- How Can We Assess the Readiness of a Product? . . . . . . . . . . .
- How Can We Ensure the Quality of Successive Releases? . . . . . . .
- How Can the Development Process Be Improved?

**A Framework for Test and Analysis**
- Validation and Verification . . . . . . . . . . . . . . . . . . . . . . .
- Degrees of Freedom
- Varieties of Software . . . . . . . . . . . . . . . . . . . . . . . . . .

**Basic Principles**
- Sensitivity
- Redundancy . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Restriction
- Partition . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Visibility . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Feedback . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**Test and Analysis Activities Within a Software Process**
- The Quality Process
- Planning and Monitoring . . . . . . . . . . . . . . . . . . . . . . . .
- Quality Goals . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Dependability Properties . . . . . . . . . . . . . . . . . . . . . . . .
- Analysis v

<!-- p.6 --> vi
CONTENTS
- Testing
- Improving the Process . . . . . . . . . . . . . . . . . . . . . . . . .
- Organizational Factors . . . . . . . . . . . . . . . . . . . . . . . . .

#### II

#### Basic Techniques

**Finite Models**
- Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Finite Abstractions of Behavior
- Control Flow Graphs . . . . . . . . . . . . . . . . . . . . . . . . . .
- Call Graphs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Finite State Machines . . . . . . . . . . . . . . . . . . . . . . . . . .

**Dependence and Data Flow Models**
- Definition-Use Pairs
- Data Flow Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Classic Analyses: Live and Avail
- From Execution to Conservative Flow Analysis . . . . . . . . . . . .
- Data Flow Analysis with Arrays and Pointers . . . . . . . . . . . . .
- Interprocedural Analysis . . . . . . . . . . . . . . . . . . . . . . . .

**Symbolic Execution and Proof of Properties**
- Symbolic State and Interpretation . . . . . . . . . . . . . . . . . . .
- Summary Information
- Loops and Assertions . . . . . . . . . . . . . . . . . . . . . . . . . .
- Compositional Reasoning
- Reasoning about Data Structures and Classes . . . . . . . . . . . . .

**Finite State Verification**
- Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- State Space Exploration
- The State Space Explosion Problem . . . . . . . . . . . . . . . . . .
- The Model Correspondence Problem
- Granularity of Modeling . . . . . . . . . . . . . . . . . . . . . . . .
- Intensional Models . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Model Refinement . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Data Model Verification with Relational Algebra . . . . . . . . . . .

#### III

#### Problems and Methods

**Test Case Selection and Adequacy**
- Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Test Specifications and Cases
- Adequacy Criteria
- Comparing Criteria . . . . . . . . . . . . . . . . . . . . . . . . . . .

<!-- p.6 -->

<!-- p.7 -->
- CONTENTS vii

**10 Functional Testing**
10.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
10.2 Random versus Partition Testing Strategies . . . . . . . . . . . . . .
10.3 A Systematic Approach
10.4 Choosing a Suitable Approach . . . . . . . . . . . . . . . . . . . . .

**11 Combinatorial Testing**
11.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
11.2 Category-Partition Testing . . . . . . . . . . . . . . . . . . . . . . .
11.3 Pairwise Combination Testing . . . . . . . . . . . . . . . . . . . . .
11.4 Catalog-Based Testing . . . . . . . . . . . . . . . . . . . . . . . . .

**12 Structural Testing**
12.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
12.2 Statement Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . .
12.3 Branch Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
12.4 Condition Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . .
12.5 Path Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
12.6 Procedure Call Testing . . . . . . . . . . . . . . . . . . . . . . . . .
12.7 Comparing Structural Testing Criteria . . . . . . . . . . . . . . . . .
12.8 The Infeasibility Problem

**13 Data Flow Testing**
13.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
13.2 Definition-Use Associations . . . . . . . . . . . . . . . . . . . . . .
13.3 Data Flow Testing Criteria . . . . . . . . . . . . . . . . . . . . . . .
13.4 Data Flow Coverage with Complex Structures . . . . . . . . . . . . .
13.5 The Infeasibility Problem

**14 Model-Based Testing**
14.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
14.2 Deriving Test Cases from Finite State Machines . . . . . . . . . . . .
14.3 Testing Decision Structures
14.4 Deriving Test Cases from Control and Data Flow Graphs . . . . . . .
14.5 Deriving Test Cases from Grammars . . . . . . . . . . . . . . . . . .

**15 Testing Object-Oriented Software**
15.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
15.2 Issues in Testing Object-Oriented Software . . . . . . . . . . . . . .
15.3 An Orthogonal Approach to Test . . . . . . . . . . . . . . . . . . . .
15.4 Intraclass Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . .
15.5 Testing with State Machine Models . . . . . . . . . . . . . . . . . .
15.6 Interclass Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . .
15.7 Structural Testing of Classes . . . . . . . . . . . . . . . . . . . . . .
15.8 Oracles for Classes . . . . . . . . . . . . . . . . . . . . . . . . . . .
15.9 Polymorphism and Dynamic Binding . . . . . . . . . . . . . . . . .

<!-- p.8 --> viii
CONTENTS
- 15.10 Inheritance . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 15.11 Genericity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 15.12 Exceptions

**16 Fault-Based Testing**
- 16.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 16.2 Assumptions in Fault-Based Testing . . . . . . . . . . . . . . . . . .
- 16.3 Mutation Analysis
- 16.4 Fault-Based Adequacy Criteria . . . . . . . . . . . . . . . . . . . . .
- 16.5 Variations on Mutation Analysis . . . . . . . . . . . . . . . . . . . .

**17 Test Execution**
- 17.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 17.2 From Test Case Specifications to Test Cases . . . . . . . . . . . . . .
- 17.3 Scaffolding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 17.4 Generic versus Specific Scaffolding . . . . . . . . . . . . . . . . . .
- 17.5 Test Oracles . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 17.6 Self-Checks as Oracles . . . . . . . . . . . . . . . . . . . . . . . . .
- 17.7 Capture and Replay . . . . . . . . . . . . . . . . . . . . . . . . . . .

**18 Inspection**
- 18.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 18.2 The Inspection Team . . . . . . . . . . . . . . . . . . . . . . . . . .
- 18.3 The Inspection Process . . . . . . . . . . . . . . . . . . . . . . . . .
- 18.4 Checklists . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 18.5 Pair Programming

**19 Program Analysis**
- 19.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 19.2 Symbolic Execution in Program Analysis . . . . . . . . . . . . . . .
- 19.3 Symbolic Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 19.4 Summarizing Execution Paths . . . . . . . . . . . . . . . . . . . . .
- 19.5 Memory Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 19.6 Lockset Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 19.7 Extracting Behavior Models from Execution

#### IV

#### Process

**20 Planning and Monitoring the Process**
- 20.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 20.2 Quality and Process . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 20.3 Test and Analysis Strategies . . . . . . . . . . . . . . . . . . . . . .
- 20.4 Test and Analysis Plans
- 20.5 Risk Planning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 20.6 Monitoring the Process . . . . . . . . . . . . . . . . . . . . . . . . .

<!-- p.8 -->

<!-- p.9 -->
- CONTENTS ix
20.7 Improving the Process . . . . . . . . . . . . . . . . . . . . . . . . .
20.8 The Quality Team

**21 Integration and Component-based Software Testing**
21.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
21.2 Integration Testing Strategies . . . . . . . . . . . . . . . . . . . . . .
21.3 Testing Components and Assemblies

**22 System, Acceptance, and Regression Testing**
22.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
22.2 System Testing . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
22.3 Acceptance Testing . . . . . . . . . . . . . . . . . . . . . . . . . . .
22.4 Usability
22.5 Regression Testing . . . . . . . . . . . . . . . . . . . . . . . . . . .
22.6 Regression Test Selection Techniques . . . . . . . . . . . . . . . . .
22.7 Test Case Prioritization and Selective Execution . . . . . . . . . . . .

**23 Automating Analysis and Test**
23.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
23.2 Automation and Planning
23.3 Process Management . . . . . . . . . . . . . . . . . . . . . . . . . .
23.4 Static Metrics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
23.5 Test Case Generation and Execution . . . . . . . . . . . . . . . . . .
23.6 Static Analysis and Proof . . . . . . . . . . . . . . . . . . . . . . . .
23.7 Cognitive Aids . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
23.8 Version Control . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
23.9 Debugging
23.10 Choosing and Integrating Tools

**24 Documenting Analysis and Test**
24.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
24.2 Organizing Documents . . . . . . . . . . . . . . . . . . . . . . . . .
24.3 Test Strategy Document
24.4 Analysis and Test Plan . . . . . . . . . . . . . . . . . . . . . . . . .
24.5 Test Design Specification Documents . . . . . . . . . . . . . . . . .
24.6 Test and Analysis Reports . . . . . . . . . . . . . . . . . . . . . . .

**Bibliography**

**Index**

<!-- p.10 --> x
CONTENTS

<!-- p.10 -->

<!-- p.11 -->

## List of Figures
- Selective reading . . . . . . . . . . . . . . . . . . . . . . . . . . . . xxi
- Analysis and testing activities
- Validation and verification . . . . . . . . . . . . . . . . . . . . . . .
- Verification trade-off dimensions . . . . . . . . . . . . . . . . . . . .
- Unpredictable failure and predictable failure
- Initialize before use problem . . . . . . . . . . . . . . . . . . . . . .
- Dependability properties . . . . . . . . . . . . . . . . . . . . . . . .
- Abstraction coalesces execution states . . . . . . . . . . . . . . . . .
- Constructing control flow graphs . . . . . . . . . . . . . . . . . . . .
- Java method to collapse adjacent newline characters
- Statements broken across basic blocks . . . . . . . . . . . . . . . . .
- Linear-code sequence and jump (LCSAJ) . . . . . . . . . . . . . . .
- Over-approximation in a call graph
- Context sensitivity . . . . . . . . . . . . . . . . . . . . . . . . . . .
- Exponential explosion of calling contexts in a call graph . . . . . . .
- Finite state machine specification of line-end conversion procedure
5.10 Correctness relations for a finite state machine model . . . . . . . . .
5.11 Procedure to convert among Dos, Unix, and Macintosh line ends . . .
5.12 Completed FSM specification of line-end conversion procedure
- GCD calculation in Java . . . . . . . . . . . . . . . . . . . . . . . .
- Control flow graph of GCD method . . . . . . . . . . . . . . . . . .
- Data dependence graph of GCD method . . . . . . . . . . . . . . . .
- Calculating control dependence
- Control dependence tree of GCD method . . . . . . . . . . . . . . .
- Reaching definitions algorithm . . . . . . . . . . . . . . . . . . . . .
- Available expressions algorithm . . . . . . . . . . . . . . . . . . . .
- Java method with potentially uninitialized variable . . . . . . . . . .
- Control flow with definitions and uses . . . . . . . . . . . . . . . . .
6.10 Annotated CFG for detecting uses of uninitialized variables
- xi

<!-- p.12 --> xii
LIST OF FIGURES
- 6.11 CGI program in Python with misspelled variable . . . . . . . . . . .
- 6.12 Powerset lattice . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- 6.13 Spurious execution paths in interprocedural analysis
- Binary search procedure . . . . . . . . . . . . . . . . . . . . . . . .
- Concrete and symbolic tracing . . . . . . . . . . . . . . . . . . . . .
- Finite state verification . . . . . . . . . . . . . . . . . . . . . . . . .
- Misapplication of the double-check initialization pattern . . . . . . .
- FSM models from Figure 8.2 . . . . . . . . . . . . . . . . . . . . . .
- Promela finite state model . . . . . . . . . . . . . . . . . . . . . . .
- Excerpts of Spin verification tool transcript . . . . . . . . . . . . . .
- Spin guided simulation trace describing race condition . . . . . . . .
- A graphical interpretation of Spin guided simulation trace
- Dining philosophers in Promela . . . . . . . . . . . . . . . . . . . .
- A simple data race in Java . . . . . . . . . . . . . . . . . . . . . . .
- 8.10 Coarse and fine-grain models of interleaving
- 8.11 Lost update problem . . . . . . . . . . . . . . . . . . . . . . . . . .
- 8.12 OBDD encoding of a propositional formula . . . . . . . . . . . . . .
- 8.13 OBDD representation of transition relation
- 8.14 Data model of a simple Web site . . . . . . . . . . . . . . . . . . . .
- 8.15 Alloy model of a Web site. . . . . . . . . . . . . . . . . . . . . . . .
- 8.16 Alloy model of a Web site (continued) . . . . . . . . . . . . . . . . .
- 8.17 A Web site that violates the "browsability" property
- A Java method for collapsing sequences of blanks . . . . . . . . . . .
- 10.1 A Java class for finding roots of a quadratic equation . . . . . . . . .
- 10.2 A quasi-partition of a program's input domain . . . . . . . . . . . . .
- 10.3 The functional testing process . . . . . . . . . . . . . . . . . . . . .
- 11.1 Specification of Check configuration . . . . . . . . . . . . . . . . . .
- 11.2 Specification of cgi decode . . . . . . . . . . . . . . . . . . . . . . .
- 11.3 Elementary items of specification cgi decode . . . . . . . . . . . . .
- 11.4 Test case specifications for cgi decode generated after step 2 . . . . .
- 12.1 The C function cgi decode . . . . . . . . . . . . . . . . . . . . . . .
- 12.2 Control flow graph of function cgi decode . . . . . . . . . . . . . . .
- 12.3 The control flow graph of C function cgi decode′ . . . . . . . . . . .
- 12.4 Deriving a tree from a control flow graph for boundary/interior testing
- 12.5 Buggy self-organizing list
- 12.6 Control flow graph of C function search . . . . . . . . . . . . . . . .
- 12.7 Tree of boundary/interior sub-paths for C function search
- 12.8 Subsumption relations among structural test adequacy criteria . . . .
- 13.1 The C function cgi decode . . . . . . . . . . . . . . . . . . . . . . .
- 13.2 A C procedure with a large number of DU paths

<!-- p.12 -->

<!-- p.13 -->
- LIST OF FIGURES xiii
13.3 Pointer arithmetic . . . . . . . . . . . . . . . . . . . . . . . . . . . .
14.1 Functional specification of feature Maintenance . . . . . . . . . . . .
14.2 The finite state machine corresponding to Maintenance . . . . . . . .
14.3 Functional specification of feature Pricing . . . . . . . . . . . . . . .
14.4 Decision table for Pricing
14.5 Set of test cases corresponding to the modified adequacy criterion . .
14.6 Functional specification of Process shipping order
14.7 Control flow model of Process shipping order
14.8 Node-adequate test suite . . . . . . . . . . . . . . . . . . . . . . . .
14.9 Branch-adequate test suite . . . . . . . . . . . . . . . . . . . . . . .
14.10 Functional specification of Advanced search . . . . . . . . . . . . . .
14.11 BNF description of Advanced search
14.12 XML schema for Product configuration . . . . . . . . . . . . . . . .
14.13 BNF description of Product configuration . . . . . . . . . . . . . . .
14.14 Test case for feature Advanced Search . . . . . . . . . . . . . . . . .
14.15 The BNF description of Product Configuration . . . . . . . . . . . .
14.16 Sample seed probabilities for the BNF of Product Configuration . . .
15.1 Part of a Java implementation of class Model
15.2 More of the Java implementation of class Model . . . . . . . . . . . .
15.3 Class diagram for the LineItem hierarchy. . . . . . . . . . . . . . . .
15.4 Part of a Java implementation of class Account. . . . . . . . . . . . .
15.5 Impact of object-oriented design on analysis and test. . . . . . . . . .
15.6 Statechart specification of class Model . . . . . . . . . . . . . . . . .
15.7 Finite state machine corresponding to the statechart in Figure 15.6 . .
15.8 Statechart specification of class Order . . . . . . . . . . . . . . . . .
15.9 Finite state machine corresponding to the statechart in Figure 15.8 . .
15.10 Class diagram of the Chipmunk Web presence
15.11 Use/include relation for the class diagram in Figure 15.10
15.12 Sequence diagram for configuring an order
15.13 Partial intraclass control flow graph for class Model . . . . . . . . . .
15.14 Summary information for structural interclass testing . . . . . . . . .
15.15 Polymorphic method call . . . . . . . . . . . . . . . . . . . . . . . .
15.16 Part of a Java implementation of the abstract class LineItem . . . . . .
15.17 Part of a Java implementation of class CompositeItem . . . . . . . . .
16.1 Program transduce . . . . . . . . . . . . . . . . . . . . . . . . . . .
16.2 Sample mutation operators for C . . . . . . . . . . . . . . . . . . . .
16.3 Sample mutants for program Transduce . . . . . . . . . . . . . . . .
16.4 Edit distance check . . . . . . . . . . . . . . . . . . . . . . . . . . .
17.1 JUnit tests in JFlex . . . . . . . . . . . . . . . . . . . . . . . . . . .
17.2 Test harness with comparison-based test oracle . . . . . . . . . . . .
17.3 Testing with self-checks . . . . . . . . . . . . . . . . . . . . . . . .
17.4 Structural invariant as run-time self-check . . . . . . . . . . . . . . .

<!-- p.14 --> xiv
LIST OF FIGURES
- 18.1 Detailed description referenced by a checklist item. . . . . . . . . . .
- 19.1 A C program invoking cgi decode . . . . . . . . . . . . . . . . . . .
- 19.2 Purify verification tool transcript.
- 19.3 Model of memory states . . . . . . . . . . . . . . . . . . . . . . . .
- 19.4 Concurrent threads with shared variables
- 19.5 Lockset state transition diagram . . . . . . . . . . . . . . . . . . . .
- 19.6 A Java method for inserting a node in an AVL tree
- 19.7 Sample set of predicates for behavior program analysis . . . . . . . .
- 19.8 Test cases for an AVL tree . . . . . . . . . . . . . . . . . . . . . . .
- 19.9 Behavioral models for method insert . . . . . . . . . . . . . . . . . .
- 20.1 Alternative schedules . . . . . . . . . . . . . . . . . . . . . . . . . .
- 20.2 A sample A&T schedule . . . . . . . . . . . . . . . . . . . . . . . .
- 20.3 Typical fault distribution over time . . . . . . . . . . . . . . . . . . .
- 21.1 Chipmunk Web presence hierarchy
- 22.1 Version 1.0 of the C function cgi decode
- 22.2 Version 2.0 of the C function cgi decode
- 22.3 Coverage of structural test cases for cgi decode . . . . . . . . . . . .
- 22.4 Control flow graph of function cgi decode version 2.0
- 22.5 New definitions and uses for cgi decode . . . . . . . . . . . . . . . .
- 22.6 Flow graph model of the extended shipping order specification . . . .
- 23.1 CodeCrawler code size visualization . . . . . . . . . . . . . . . . . .
- 24.1 Sample document naming conventions . . . . . . . . . . . . . . . . .

<!-- p.14 -->

<!-- p.15 -->

## List of Tables
11.1 Example categories and value classes
11.2 Test case specifications for Check configuration . . . . . . . . . . . .
11.3 Parameters and values for Display control . . . . . . . . . . . . . . .
11.4 Pairwise coverage of three parameters . . . . . . . . . . . . . . . . .
11.5 Pairwise coverage of five parameters . . . . . . . . . . . . . . . . . .
11.6 Constraints for Display control . . . . . . . . . . . . . . . . . . . . .
11.7 A test catalog . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
11.8 Summary of catalog-based test cases for cgi decode . . . . . . . . . .
12.1 Test cases for cgi decode . . . . . . . . . . . . . . . . . . . . . . . .
13.1 Definitions and uses for C function cgi decode
13.2 DU pairs for C function cgi decode
14.1 A test suite derived from the FSM of Figure 14.2
15.1 Test cases to satisfy transition coverage criterion . . . . . . . . . . . .
15.2 Simple transition coverage . . . . . . . . . . . . . . . . . . . . . . .
15.3 Equivalent scenarios
15.4 Pairwise combinatorial coverage of polymorphic binding . . . . . . .
15.5 Testing history for class LineItem . . . . . . . . . . . . . . . . . . . .
15.6 Testing history for class CompositeItem
20.1 Standard severity levels for root cause analysis . . . . . . . . . . . . .
21.1 Integration faults. . . . . . . . . . . . . . . . . . . . . . . . . . . . .
- xv

<!-- p.16 --> xvi
LIST OF TABLES

<!-- p.16 -->

<!-- p.17 -->

## Preface
This book addresses software test and analysis in the context of an overall effort to achieve quality. It is designed for use as a primary textbook for a course in software test and analysis or as a supplementary text in a software engineering course, and as a resource for software developers.
The main characteristics of this book are:
- It assumes that the reader's goal is to achieve a suitable balance of cost, schedule, and quality. It is not oriented toward critical systems for which ultra-high reliability must be obtained regardless of cost, nor will it be helpful if one's aim is to cut cost or schedule regardless of consequence.
- It presents a selection of techniques suitable for near-term application, with sufficient technical background to understand their domain of applicability and to consider variations to suit technical and organizational constraints. Techniques of only historical interest and techniques that are unlikely to be practical in the near future are omitted.
- It promotes a vision of software testing and analysis as integral to modern software engineering practice, equally as important and technically demanding as other aspects of development. This vision is generally consistent with current thinking on the subject, and is approached by some leading organizations, but is not universal.
- It treats software testing and static analysis techniques together in a coherent framework, as complementary approaches for achieving adequate quality at acceptable cost.

#### Why This Book?
One cannot "test quality into" a badly constructed software product, but neither can one build quality into a product without test and analysis. The goal of acceptable quality at acceptable cost is both a technical and a managerial challenge, and meeting the goal requires a grasp of both the technical issues and their context in software development.
- xvii

<!-- p.18 --> xviii
Preface
- It is widely acknowledged today that software quality assurance should not be a phase between development and deployment, but rather a set of ongoing activities interwoven with every task from initial requirements gathering through evolution of the deployed product. Realization of this vision in practice is often only partial. It requires careful choices and combinations of techniques fit to the organization, products, and processes, but few people are familiar with the full range of techniques, from inspection to testing to automated analyses. Those best positioned to shape the organization and its processes are seldom familiar with the technical issues, and vice versa. Moreover, there still persists in many organizations a perception that quality assurance requires less skill or background than other aspects of development.
- This book provides students with a coherent view of the state of the art and practice, and provides developers and managers with technical and organizational approaches to push the state of practice toward the state of the art.

#### Who Is This Book For?
Students who read portions of this book will gain a basic understanding of principles and issues in software test and analysis, including an introduction to process and organizational issues. Developers, including quality assurance professionals, will find a variety of techniques with sufficient discussion of technical and process issues to support adaptation to the particular demands of their organization and application domain.
Technical managers will find a coherent approach to weaving software quality assurance into the overall software process. All readers should obtain a clearer view of the interplay among technical and nontechnical issues in crafting an approach to software quality.
- Students, developers, and technical managers with a basic background in computer science and software engineering will find the material in this book accessible without additional preparation. Some of the material is technically demanding, but readers may skim it on a first reading to get the big picture, and return to it at need.
- A basic premise of this book is that effective quality assurance is best achieved by selection and combination of techniques that are carefully woven into (not grafted onto) a software development process for a particular organization. A software quality engineer seeking technical advice will find here encouragement to consider a wider context and participate in shaping the development process. A manager whose faith lies entirely in process, to the exclusion of technical knowledge and judgment, will find here many connections between technical and process issues, and a rationale for a more comprehensive view.

#### How to Read This Book
This book is designed to permit selective reading. Most readers should begin with
Part I, which presents fundamental principles in a coherent framework and lays the groundwork for understanding the strengths and weaknesses of individual techniques and their application in an effective software process. Part II brings together basic tech-

<!-- p.18 -->

<!-- p.19 -->
- xix nical background for many testing and analysis methods. Those interested in particular methods may proceed directly to the relevant chapters in Part III of the book. Where there are dependencies, the Required Background section at the beginning of a chapter indicates what should be read in preparation. Part IV discusses how to design a systematic testing and analysis process and incorporates it into an overall development process, and may be read either before or after Part III.
Readers new to the field of software test and analysis can obtain an overview by reading
Chapters
- Software Test and Analysis in a nutshell
- A Framework for Test and Analysis
- Test and Analysis Activities within a Software Process
- Functional Testing
- Combinatorial Testing
- Model-Based Testing
- Testing Object-Oriented Software
- Test Execution
- Inspection
- Program Analysis
- Planning and Monitoring the Process

#### Notes for Instructors
This book can be used in an introductory course in software test and analysis or as a supplementary text in an undergraduate software engineering course.
An introductory graduate-level or an undergraduate level course in software test and analysis can cover most of the book. In particular, it should include
- All of Part I (Fundamentals of Test and Analysis), which provides a complete overview.
- Most of Part II (Basic Techniques), which provides fundamental background, possibly omitting the latter parts of Chapters 6 (Dependence and Data Flow
Models) and 7 (Symbolic Execution and Proof of Properties). These chapters are particularly suited for students who focus on theoretical foundations and those who plan to study analysis and testing more deeply.
- A selection of materials from Parts III (Problems and Methods) and IV (Process).
For a course with more emphasis on techniques than process, we recommend
- Chapter 10 (Functional Testing), to understand how to approach black-box testing.
- The overview section and at least one other section of Chapter 11 (Combinatorial
Testing) to grasp some combinatorial techniques.

<!-- p.20 --> xx
Preface
- Chapter 12 (Structural Testing), through Section 12.3, to introduce the basic cov- erage criteria.
- Chapter 13 (Data Flow Testing), through Section 13.3, to see an important appli- cation of data flow analysis to software testing.
- The overview section and at least one other section of Chapter 14 (Model-based
- Testing) to grasp the interplay between models and testing.
- Chapter 15 (Testing Object-Oriented Software) to appreciate implications of the object-oriented paradigm on analysis and testing.
- Chapter 17 (Test Execution), to manage an easily overlooked set of problems and costs.
- Chapter 18 (Inspection) to grasp the essential features of inspection and appreci- ate the complementarity of analysis and test.
- Chapter 19 (Program Analysis) to understand the role of automated program analyses and their relation to testing and inspection techniques.
- Chapters 20 (Planning and Monitoring the Process), 21 (Integration and Component- based Software Testing), and 22 (System, Acceptance, and Regression Testing)
to widen the picture of the analysis and testing process.
For a stronger focus on software process and organizational issues, we recommend
- Chapter 10 (Functional Testing), a selection from Chapters 11 and 14 (Com- binatorial Testing and Model-Based Testing), and Chapters 15 (Testing Object-
- Oriented Software), 17 (Test Execution), 18 (Inspection), and 19 (Program Anal- ysis) to provide a basic overview of techniques.
- Part IV, possibly omitting Chapter 23 (Automating Analysis and Test), for a comprehensive view of the quality process.
- When used as a supplementary text in an undergraduate software engineering course,
Chapters 1 (Software Test and Analysis in a Nutshell), and 2 (A Framework for Test and Analysis) can provide a brief overview of the field. We recommend completing these two essential chapters along with either Chapter 4, or a selection of chapters from Part III, or both, depending on the course schedule. Chapter 4 (Test and Analysis
Activities within a Software Process) can be used to understand the essential aspects of a quality process. The following chapters from Part III will help students grasp essential techniques:
- Chapter 10 (Functional Testing) and a selection of techniques from Chapters 11
- (Combinatorial Testing) and 14 (Model-Based Testing), to grasp basic black-box testing techniques.
- Chapter 12 (Structural Testing), through Section 12.3, to introduce basic cover- age criteria.

<!-- p.21 --> xxi
- Undergraduate-level course on software test and analysis
- Graduate-level course with emphasis on process
- Graduate-level course with emphasis on techniques
- Supplementary text in an undergraduate software engineering course
Fundamentals
- SW A&T in a Nutshell
- A Framework for A&T
- Basic Principles
Part I:
- A&T within a SW Process
- Finite Models
Techniques
- Dependence and Data Flow
Part II:
- Symbolic Execution & Proof
- Finite State Verification
- Test Case Selection & Adequacy
- Functional Testing
- Combinatorial Testing
- Structural Testing
Problems and Methods
- Data Flow Testing
- Model-Based Testing
- Testing Object Oriented Software
- Fault Based Testing
- Test Execution
Part III:
- Inspection
- Essential material for the general reader
- Program Analysis
- Essential chapter for a short course
- Planning and Monitoring
- Integration Testing
- Next priority for selective reading
- System, Acceptance & Regression
Process
Part IV:
- Automating A&T
- Topics for a longer course or a
- Documenting A&T second reading
- Figure 1: Selecting core material by need

<!-- p.22 --> xxii
Preface
- Chapter 15 (Testing Object-Oriented Software), through Section 15.3, to appre- ciate implications of the object oriented paradigm on analysis and testing.
- Chapter 17 (Test Execution), to manage an easily overlooked set of problems and costs.
- Chapter 18 (Inspection), to grasp the essential features of inspection.
- In addition, Chapter 20 (Planning and Monitoring the Process) is useful to gain a deeper appreciation of the interplay between software quality activities and other aspects of a software process.
- If the computer science graduate curriculum does not include a course devoted to analysis and testing, we recommend that a graduate software engineering course also cover Chapters 5 (Finite Models), 8 (Finite State Verification), and 19 (Program
Analysis) to provide essential technical background.
Supplementary material and a discussion forum are available on the book Web site, http://www.wiley.com/college/pezze

<!-- p.20 -->

<!-- p.21 -->

<!-- p.22 -->

<!-- p.23 -->

### Part I

## Fundamentals of Test and

## Analysis

<!-- p.24 -->
