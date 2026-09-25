# Spillner et al. — Software Testing Foundations (Certified Tester Study Guide) — Chương 5: Dynamic Analysis Test Design Techniques

> Nguồn: `Software Testing Foundations A Study Guide for the Certified Tester Exam[5309302].PDF` — trang 120–183 (PDF 305 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.120 -->
- 5 Dynamic Analysis – Test Design Techniques

#### Dynamic Analysis –

#### Test Design Techniques
This chapter describes techniques for testing software by executing the test objects on a computer. It presents the different techniques, with examples, for specifying test cases and for defining test exit criteria.
- These ➞test design techniques are divided into three categories: black box testing, white box testing, and experience-based testing.
Usually, testing of software is seen as the execution of the test object on a
- Execution of the test object computer. For further clarification, the phrase ➞dynamic analysis is used.
- on a computer
The test object (program) is fed with input data and executed. To do this, the program must be executable. In the lower test stages (component and integration testing), the test object cannot be run alone but must be embedded into a test harness or test bed to obtain an executable program (see figure 5-1).
- The test object will usually call different parts of the program through
- A test bed is necessary predefined interfaces. These parts of the program are represented by placeholders called stubs when they are not yet implemented and there­ fore aren't ready to be used or if they should be simulated for this particu­ lar test of the test object. Stubs simulate the input/output behavior of the part of the program that usually would be called by the test object.1
- In contrast to stubs, with their rudimental functionality, the ➞dummy or ➞mock-up offers additional functionality, often near the final functionality for testing purposes. A mock-up usually has more functionality than a dummy.

<!-- p.121 -->
- 5 Dynamic Analysis – Test Design Techniques
- Figure 5–1
- Testtreiber
- Test driver
- Test bed
- Testfall 1
- Testfall 2
- Testfall n
- Test case 1
- Test case 2
- Test case n
- Stub 1
- Stub 1
- PoC
- PoC
- Test output
- Stub 2
- Stub 2
- PoO
- PoO
- Ausgaben
- Comparison

#### Test object

#### Testobjekt
- Vergleich
- & protocol
- & Protokoll
- Stub k
- Stub k
- Run time environment,
- Laufzeitumgebung, analysis tools, monitors
- Analysewerkzeuge, Monitore
- Platzhalter
- Test stubs
- Furthermore, the test bed must supply the test object with input data. In most cases, it is necessary to simulate a part of the program that is sup­ posed to call the test object. A test driver does this. Driver and stub com­ bined establish the test bed. Together, they constitute an executable pro­ gram with the test object itself.
- The tester must often create the test bed, or the tester must expand or modify standard (generic) test beds, adjusting them to the interfaces of the test object. Test bed generators can be used as well (see section 7.1.4). An executable test object makes it possible to execute the dynamic test.
- The objective of testing is to show that the implemented test object
Systematic approach for
- fulfills specified requirements as well as to find possible faults and failures.
determining the test cases
- With as little cost as possible, as many requirements as possible should be checked and as many failures as possible should be found. This goal requires a systematic approach to test case design. Unstructured testing
- "from your gut feeling" does not guarantee that as many as possible, maybe even all, different situations supported by the test object are tested.
- The following steps are necessary to execute the tests:
- Step wise approach
- Determine conditions and preconditions for the test and the goals to be achieved.
- Specify the individual test cases.

<!-- p.122 -->
- 5 Dynamic Analysis – Test Design Techniques
- Determine how to execute the tests (usually chaining together several test cases).
This work can be done very informally (i.e., undocumented) or in a formal way as described in this chapter. The degree of formality depends on sev­ eral factors, such as the application area of the system (for example, safetycritical software), the maturity of the development and test process, time constraints, and knowledge and skill level of the project participants, just to mention a few.
- At the beginning of this activity, the test basis is analyzed to determine
- Conditions, preconditions, what must be tested (for example, that a particular transaction is correctly
- and goals executed). The test objectives are identified, for example, demonstrating that requirements are met. The failure risk should especially be taken into account. The tester identifies the necessary preconditions and conditions for the test, such as what data should be in a database.
- The traceability between specifications and test cases allows an analy­
- Traceability sis of the impact of the effects of changed specifications on the test, that is, the necessity for creation of new test cases and removal or change of exist­ ing ones. Traceability also allows checking a set of test cases to see if it cov­ ers the requirements. Thus, coverage can be a criterion for test exit.
- In practice, the number of test cases can soon reach hundreds or thou­ sands. Only traceability makes it possible to identify the test cases that are affected by specification changes.
- Part of the specification of the individual test cases is determining test
- ➞Test case specification input data for the test object. They are determined using the methods described in this chapter. However, the preconditions for executing the test case, as well as the expected results and expected postconditions, are necessary for determining if there is a failure (for detailed descriptions, see
[IEEE 829]).
- The expected results (output, change of internal states, etc.) should be
- Determining expected result determined and documented before the test cases are executed. Other­
- and behavior wise, an incorrect result can easily be interpreted as correct, thus causing a failure to be overlooked.
- It does not make much sense to execute an individual test case. Test
- Test case execution cases should be grouped in such a way that a whole sequence of test cases is executed (test sequence, test suite or test scenario). Such a test sequence is documented in the ➞test procedure specifications or test instructions.
This document commonly groups the test cases by topic or by test objec­ tives. Test priorities and technical and logical dependencies between the

<!-- p.123 -->
- 5 Dynamic Analysis – Test Design Techniques tests and regression test cases should be visible. Finally, the test execution schedule (assigning tests to testers and determining the time for execu­ tion) is described in a ➞test schedule document.
- To be able to execute a test sequence, a ➞test procedure or ➞test script is required. A test script contains instructions for automatically exe­ cuting the test sequence, usually in a programming language or a similar notation, the test script may contain the corresponding preconditions as well as instruction for comparing the actual and expected results. JUnit is an example of a framework that allows easy programming of test scripts in
- Java [URL: xunit].
- Several different approaches are available for designing tests. They
Black box and white box
- can roughly be categorized into two groups: black box techniques2 and test design techniques
- white box techniques3. To be more precise, they are collectively called test case design techniques because they are used to design the respective test cases.
- In black box testing, the test object is seen as a black box. Test cases are derived from the specification of the test object; information about the inner structure is not necessary or available. The behavior of the test object is watched from the outside (the ➞Point of Observation, or PoO, is outside the test object). The operating sequence of the test object can only be influenced by choosing appropriate input test data or by setting appro­ priate preconditions. The ➞Point of Control (PoC) is also located outside of the test object. Test cases are designed using the specification or the requirements of the test object. Often, formal or informal models of the software or component specification are used. Test cases can be systemat­ ically derived from such models.
- In white box testing, the program text (code) is used for test design.
- During test execution, the internal flow in the test object is analyzed (the
- Point of Observation is inside the test object). Direct intervention in the execution flow of the test object is possible in special situations, such as, for example, to execute negative tests or when the component's interface is not capable of initiating the failure to be provoked (the Point of Control can be located inside the test object). Test cases are designed with the help of the program structure (program code or detailed specification) of the test object (see figure 5-2). The usual goal of white box techniques is to
- Black box techniques are also called requirements-based testing techniques
- White box techniques are sometimes called glass box or open box techniques because it is impossible to see through a white box. However, these terms are not used often.

<!-- p.124 -->
- 5 Dynamic Analysis – Test Design Techniques achieve a specified coverage; for example, 80% of all statements of the test object shall be executed at least once. Extra test cases may be systemati­ cally derived to increase the degree of coverage.
- Figure 5–2
- Black box approach
- White box approach
- PoC and PoO at black box
- Test input data
- Testdaten
- Test input data
- Testdaten and white box techniques
- PoC
- PoC
- PoC
- PoC
- Test output data
- Test output data
- Test object
- Testobjekt
- Testausgaben
- Testausgaben m1 (a,b,c) { m1 (a,b,c) {
- PoO
- PoO
- PoO
- PoO
- Test object
- Testobjekt
- If (x > a)
- If (x > a)
- }
- }
- PoC and PoO "outside"
- PoC and/or PoO "inside" the test object the test object
White box testing is also called structural testing because it considers the structure (component hierarchy, control flow, data flow) of the test object.
The black box testing techniques are also called functional, specificationbased, or behavioral testing techniques because the observation of the input/output behavior is the main focus [Beizer 95]. The functionality of the test object is the center of attention.
- White box testing can be applied at the lower levels of the testing, i.e., component and integration test. A system test oriented on the program text is normally not very useful. Black box testing is predominantly used for higher levels of testing even though it is reasonable in component tests.
Any test designed before the code is written (test-first programming, testdriven development) is essentially applying a black box technique.
- Most test methods can clearly be assigned to one of the two categories.
Some have elements of both and are sometimes called gray box techniques.
- In the sections 5.1 and 5.2, black box and white box techniques are described in detail.
- Intuitive and experience-based testing is usually black box testing. It is
- Intuitive test case design described in a special section (section 5.3) because it is not a systematic technique. This test design technique uses the knowledge and skill of peo­ ple (testers, developers, users, stakeholders) to design test cases. It also uses knowledge about typical or probable faults and their distribution in the test object.

<!-- p.125 -->
- 5 Dynamic Analysis – Test Design Techniques

#### Black Box Testing Techniques
- In black box testing, the inner structure and design of the test object is unknown or not considered. The test cases are derived from the specifica­ tion, or they are already available as part of the specification ("specification by example"). Black box techniques are also called specification based because they are based on specifications (of requirements). A test with all possible input data combinations would be a complete test, but this is unre­ alistic due to the enormous number of combinations (see section 2.1.4).
- During test design, a reasonable subset of all possible test cases must be selected. There are several methods to do that, and they will be shown in the following sections.

#### Equivalence Class Partitioning
- The domain of possible input data for each input data element is divided
Input domains are divided
- into ➞equivalence classes (equivalence class partitioning). An equivalence into equivalence classes
- class is a set of data values that the tester assumes are processed in the same way by the test object. Testing one representative of the equivalence class is considered sufficient because it is assumed that for any other input value of the same equivalence class, the test object will show the same reaction or behavior. Besides equivalence classes for correct input, those for incor­ rect input values must be tested as well.
- The example for the calculation of the dealer discount from section 2.2.2 is revis­
Example for equivalence
- ited here to clarify the facts. Remember, the program will prescribe the dealer dis­ class partitioning count. The following text is part of the description of the requirements: "For a sales price of less than $15,000, no discount shall be given. For a price up to
- $20,000, a 5% discount is given. Below $25,000, the discount is 7%, and from
- $25,000 onward, the discount is 8.5%."
- Four different equivalence classes with correct input values (called valid equivalence classes, or vEC, in the table) can easily be derived for calculating the discount (see table 5-1).
- Table 5–1
- Parameter
- Equivalence classes
- Representative
Valid equivalence classes
- vEC1: 0  x < 15000
- Sales price vEC2: 15000  x  20000 and representatives vEC3: 20000 < x < 25000 vEC4: x  25000
- In section 2.2.2, the input values 14,500, 16,500, 24,750, 31,800 (see table 2-2) were chosen.

<!-- p.126 -->
- Black Box Testing Techniques
- Every value is a representative for one of the four equivalence classes. It is assumed that test execution with input values like, for example, 13400, 17000,
22300, and 28900 does not lead to further insights and therefore does not find further failures. With this assumption, it is not necessary to execute those extra test cases. Note that tests with boundary values of the equivalence classes (for example, 15000) are discussed in section 5.1.2.
Besides the correct input values, incorrect or invalid values must be tested.
- Equivalence classes with
Equivalence classes for incorrect input values must be derived as well, and
- invalid values test cases with representatives of these classes must be executed. In the example we used earlier, there are the following two invalid equivalence classes4 (iEC).
- Table 5–2
Parameter
- Equivalence classes
- Representative
- Invalid equivalence classes iEC1: x < 0
Sales price
- and representatives negative, i.e., wrong sales price iEC2: x > 1000000 unrealistically high sales pricea a.
- The value 1,000,000 is chosen arbitrarily. Discuss with the car manufacturer or dealer what is unrealistically high!
The following describes how to systematically derive the test cases. For
- Systematic development every input data element that should be tested (e.g., function/method
- of the test cases parameter at component tests or input screen field at system tests), the domain of all possible input values is determined. This domain is the equivalence class containing all valid or allowed input values. Following the specification, the program must correctly process these values. The val­ ues outside of this domain are seen as equivalence classes with invalid input values. For these values as well, it must be tested how the test object behaves.
- The next step is refining the equivalence classes. If the test object's
- Further partitioning of the specification tells us that some elements of equivalence classes are pro­
- equivalence classes cessed differently, they should be assigned to a new (sub) equivalence class. The equivalence classes should be divided until each different requirement corresponds to an equivalence class. For every single equiva­ lence class, a representative value should be chosen for a test case.
- A more correct term would be equivalence classes for invalid values instead of invalid equivalence class because the equivalence class itself is not invalid, only the values of this class, referring to the specified input.

<!-- p.127 -->
- 5 Dynamic Analysis – Test Design Techniques
- To complete the test cases, the tester must define the preconditions and the expected result for every test case.
- The same principle of dividing into equivalence classes can be used for
- Equivalence classes the output data. However, identification of the individual test cases is more for output values expensive because for every chosen output value, the corresponding input value combination causing this output must be determined. For the output values as well, the equivalence classes with incorrect values must not be left out.
- Partitioning into equivalence classes and selecting the representatives should be done carefully. The probability of failure detection is highly dependent upon the quality of the partitioning as well as which test cases are executed. Usually, it is not trivial to produce the equivalence classes from the specification or from other documents.
- The best test values are certainly those verifying the boundaries of the
- Boundaries of the equivalence classes. There are often misunderstandings or inaccuracies in equivalence classes the requirements at these spots because our natural language is not precise enough to accurately define the limits of the equivalence classes. The col­ loquial phrase … less than $15000 … within the requirements may mean that the value 15000 is inside (EC: x <= 15000) or outside of the equiva­ lence class (EC: x < 15000). An additional test case with x = 15000 may detect a misinterpretation and therefore failure. Section 5.1.2 discusses the analysis of the boundary values for equivalence classes in detail.
- To clarify the procedure for building equivalence classes, all possible equivalence
- Example: classes for an integer input value shall be identified. The following equivalence
- Equivalence class classes result for the integer parameter extras of the function construction for integer
- calculate_price():: input values
- Table 5–3
- Parameter
- Equivalence classes
- Equivalence classes vEC1: [MIN_INT,…, MAX_INT] a extras for integer input values
- iEC1: NaN (Not a Number) a.
- MIN_INT and MAX_INT each describe the minimum and maximum integer num­ ber that the computer can represent. These may vary depending on the hard­ ware.
- Notice that the domain is limited on a computer by the computer's maximum and minimum values, contrary to plain mathematics. Using values outside the com­ puter domain often leads to failures because such exceptions are not caught cor­ rectly.

<!-- p.128 -->
- Black Box Testing Techniques
- The equivalence class for incorrect values is derived from the following con­ sideration: Incorrect values are numbers that are greater or smaller than the range of the applicable interval or every nonnumeric value.5 If it is assumed that the program's reaction on an incorrect value is always the same (e.g., an exception handling that delivers the error code NOT_VALID), then it is sufficient to map all possible incorrect values on one common equivalence class (named NaN for Not a
Number here). Floating-point numbers are part of this equivalence class because it is expected that the program displays an error message to inputs such as 3.5. In this case, the equivalence class partitioning method does not require any further subdivision because the same reaction is expected for every wrong input. How­ ever, an experienced tester will always include a test case with a floating-point number in order to determine if the program rounds the number and then uses the corresponding integer number for its computation. The basis for this addi­ tional test case is thus experience-based testing (see section 5.3).
- Because negative and positive values are usually handled differently, it is sen­ sible to further partition the valid equivalence class (cEV1). Zero is also an input, which often leads to failure.
- Table 5–4
Parameter
- Equivalence classes
- Representatives
- Equivalence classes and vEC1: [MIN_INT, …, 0[a extras
- representative values for vEC : [0, …, MAX_INT]
integer inputs iEC1: NaN (Not a Number)
- "f" a.
- '[' Specifies an open interval until just below the given value, but not including it. The definition [MIN_INT, ... , -1] is equivalent because we deal with integer numbers in this case.
The representative was chosen relatively arbitrarily from the three equivalence classes. Additionally, we should test the boundary values (see section 5.1.2) of the corresponding equivalence classes: MIN_INT, -1, 0, MAX_INT. For the equivalence classes of the invalid values, no boundary values can be given.
- Thus, using equivalence partitioning and including the boundary values for the integer parameter extras results in the following seven values to be tested:
- {"f", MIN_INT, -123, -1, 0, 654, MAX_INT}.
For each of these inputs, the predicted outputs or reactions of the test object must be defined, in order to decide after running the test if there was a failure.
- If, and which, incorrect values are found by the compiler depends on the chosen pro­ gramming language and the compiler and runtime system chosen. This may happen when calling the test driver. In our example we assume that the compiler does not rec­ ognize incorrect parameter values. Thus, their processing must be checked during dynamic testing.

<!-- p.129 -->
- 5 Dynamic Analysis – Test Design Techniques
- For the integer input data of the example, it is very easy to determine
Equivalence classes of
- equivalence classes and the corresponding representative test values.
inputs, which are no basic
- Besides the basic data types, data structures and sets of objects can also data types occur. It must then be decided in each case with which representative val­ ues to execute the test case.
- The following example should clarify this: A potential customer can be a working
Example for input values
- person, a student, a trainee, or a retired person. If the test object needs to react to be selected from a set
- differently to each kind of customer, then every possibility must be verified with an additional test case. If there is no requirement for different reactions for each person type, then one test case may be sufficient.
- If the test object is the component that calculates payment options
- (EasyFinance), then four different test cases must be provided. Financing will surely be calculated differently for the different customer groups. Details must be looked up in the requirements. Each calculation must be verified by a test to check the correctness of the calculations and to find failures.
- For the test of the component that handles the online configuration of the car
- (VirtualShowRoom), it may be sufficient to choose only one representative for the customer, such as, for example, a working person. It is probably not relevant if a student or a retired person configures the car. The tester should, however, be aware that if she executes the test with the input working person only, she would not be able to tell anything about the correctness of the car configuration for any of the other person groups.
- The following hints can help determine equivalence classes:
Hint for determining
- equivalence classes
- For the inputs as well as for the outputs, identify the restrictions and conditions from the specification.
- For every restriction or condition, partition into equivalence classes:
- If a continuous numerical domain is specified, then create one valid and two invalid equivalence classes.
- If a number of values should be entered, then create one valid (with all possi­ ble correct values) and two invalid equivalence classes (less and more than the correct number).
- If a set of values is specified where each value may possibly be treated differ­ ently, then create one valid equivalence class for each value of the set (con­ taining exactly this one value) and one additional invalid equivalence class
- (containing all possible other values).
- If there is a condition that must be fulfilled, then create one valid and one in­ valid equivalence class to test the condition fulfilled and not fulfilled.
- If there is any doubt that the values of one equivalence class are treated equally, the equivalence class should be divided further into subclasses.

<!-- p.130 -->
- Black Box Testing Techniques
Test Cases
Usually, the test object has more than one input parameter. The equiva­
- Combination of the lence class technique results in at least two equivalence classes (one valid
- representatives and one invalid) for each of these parameters of the test object. Therefore, there are at least two representative values that must be used as test input for each parameter.
- In order to specify a test case, you must assign each parameter an input value. For this purpose, it must be decided which of the available values should be combined to form test cases. To guarantee that all test object reactions (modeled by the equivalence class division) are triggered, you must combine the input values (i.e., the representatives of the corre­ sponding equivalence classes), using the following rules:
- The representative values of all valid equivalence classes should be
- Rules for test case design combined to test cases, meaning that all possible combinations of valid equivalence classes will be covered. Any of those combinations builds a valid test case or a positive test case.
- Separate test of the
- The representative value of an invalid equivalence class shall be com­ bined only with representatives of other valid equivalence classes.
invalid value
- Thus, for every invalid equivalence class an additional negative test case shall be specified.
- Restriction of the number
The number of valid test cases is the product of the number of valid equiv­ alence classes per parameter. Because of this multiplicative combination,
- of test cases even a few parameters can generate hundreds of valid test cases. Since it is seldom possible to use that many test cases, more rules are necessary to reduce the number of valid test cases:
- Combine the test cases and sort them by frequency of occurrence (typ­
- Rules for test case restriction ical usage profile). Prioritize the test cases in this order. That way only the relevant test cases (or combinations appearing often) are tested.
- Test cases including boundary values or boundary value combinations are preferred.
- Combine every representative of one equivalence class with every representative of the other equivalence classes (i.e., pairwise combina­ tions6 instead of complete combinations).
- See section 4.2.5 in [Bath 08]. The pairwise combination test method is described in this book in section 5.1.4.

<!-- p.131 -->
- 5 Dynamic Analysis – Test Design Techniques
- Ensure that every representative of an equivalence class appears in at least one test case. This is a minimum criterion.
- Representatives of invalid equivalence classes should not be combined with representatives of other invalid equivalence classes.
- The representatives of invalid equivalence classes are not combined. An
Test invalid values separately
- invalid value should only be combined with valid ones because an incor­ rect parameter value normally triggers an exception handling. This is usu­ ally independent of values of other parameters. If a test case combines more than one incorrect value, defect masking may result and only one of the possible exceptions is actually triggered and tested. When a failure appears, it is not obvious which of the incorrect values has triggered the effect. This leads to extra time and cost for failure analysis.7
- In the following example, the function calculate_price() from the VSR-Subsys­
- Example: tem DreamCar serves as test object (specified in section 3.2.3). We must test if the
Test of the DreamCar price
- function calculates the correct total price from its input values. We assume that calculation the inner structure of the function is unknown. Only the functional specification of the function and the external interface are known.
double calculate_price ( double baseprice,
- // base price of the vehicle double specialprice,
- // special model addition double extraprice,
- // price of the extras int extras,
- // number of extras double discount
- // dealer's discount )
- The equivalence class technique is used to derive the required test cases from the
- Step 1: input parameters. First, we identify the domain for every input parameter. This
Identifying the domain
- results in equivalence classes for valid and invalid values for each parameter (see table 5-5).
- With this technique, at least one valid and one invalid equivalence class per parameter has been derived exclusively from the interface specifications (test data generators work in a similar way; see section 7.1.2).
- It is sometimes useful to combine representatives of invalid equivalence classes to pro­ duce additional test cases, thus provoking further failures.

<!-- p.132 -->
- Black Box Testing Techniques
- Table 5–5
Parameter
- Equivalence classes
- Equivalence classes baseprice
- vEC11: [MIN_DOUBLE, … , MAX_DOUBLE] for integer input values iEC11: NaN specialprice
- vEC21: [MIN_DOUBLE, … , MAX_DOUBLE] iEC21: NaN extraprice
- vEC31: [MIN_DOUBLE, … , MAX_DOUBLE] iEC31: NaN extras
- vEC41: [MIN_INT, … , MAX_INT] iEC41: NaN discount
- vEC51: [MIN_DOUBLE, … , MAX_DOUBLE] iEC51: NaN
In order to further subdivide these equivalence classes, information about the
- Step 2: Refine the equivalence classes based functionality of this method is needed. The functional specification delivers this information (see section 3.2.3). From this specification the following statements
- on the specification relevant for testing can be found:
- Parameters 1 to 3 are prices (of cars). Prices are not negative. The specification does not define any price limits.
- The value extras controls the discount for the supplementary equipment (10% if extras  3 and 15% if extras  5). The parameter extras defines the number of chosen parts of supplementary equipment and therefore it cannot be nega­ tive.8 The specification does not define an upper limit for the number.
- The parameter discount denotes a general discount and is given as a percentage between 0 and 100. Because the specification text defines the limits for the dis­ count for supplementary equipment as a percentage, the tester can assume that this parameter is entered as a percentage as well. Consultation with the client will otherwise clarify this matter.
These considerations are based not only on the functional specification. Rather, the analysis uncovers some "holes" in the specification. The tester fills these holes by making plausible assumptions based on application domain or general know­ ledge and her testing experience or by asking colleagues (testers or developers). If there is any doubt, consultation with the client is useful. The equivalence classes already defined before can be refined (partitioned into subclasses) during this analysis. The more detailed the equivalence classes are, the more precise the test.
The class partition is complete when all conditions in the specification as well as conditions from the tester's knowledge are incorporated.
- Floating-point numbers are part of the equivalence class NaN. See table 5-5 for designing equivalence classes for integer number values.

<!-- p.133 -->
- 5 Dynamic Analysis – Test Design Techniques
- Table 5–6
- Parameter
- Equivalence classes
- Representatives
Further partitioning of the
- baseprice vEC11: [0, … , MAX_DOUBLE]
equivalence classes of the
- iEC11: [MIN_DOUBLE, … , 0[a parameter of the function
- iEC12: NaN
- "abc"
Calculate_price() with
- specialprice vEC21: [0, … , MAX_DOUBLE]
representatives iEC21: [MIN_DOUBLE, … , 0[ iEC22: NaN
- "abc" extraprice vEC31: [0, … , MAX_DOUBLE]
iEC31: [MIN_DOUBLE, … , 0[ iEC32: NaN
- "abc" extras vEC41: [0, … , 2]
vEC42: [3, 4]
vEC43: [5, … , MAX_INT]
iEC41: [MIN_INT, … , 0[ iEC42: NaN
- "abc" discount vEC51: [0, … , 100]
iEC51: [MIN_DOUBLE, … , 0[ iEC52: ]100, … , MAX_DOUBLE]
iEC53: NaN
- "abc" a.
- 0[ means approaching, but not including zero.
- The result: Altogether, 18 equivalence classes are produced, 7 for correct/valid parameter values and 11 for incorrect/invalid ones.
- To get input data, one representative value must be chosen for every equiva­
- Step 3: lence class. According to equivalence class theory, any value of an equivalence
- Select representatives class can be used. In practice, perfect decomposition is seldom done. Due to an absence of detailed information, lack of time, or just lack of motivation, the decomposition is aborted at a certain level. Several equivalence classes might even (incorrectly) overlap.9 Therefore, one must remember that there could be values inside an equivalence class where the test object could react differently.
- Usage frequencies of different values may also be important.
- Hence, in the example, the values for the valid equivalence classes are selected to represent plausible values and values that will probably often appear in prac­ tice. For invalid equivalence classes, possible values with low complexity are cho­ sen. The selected values are shown in table 5-6.
- The next step is to combine the values to test cases. Using the previously given
- Step 4: rules, we get 1 × 1 × 1 × 3 × 1 = 3 valid test cases (by combining the representa­
Combine the test cases
- tives of the valid equivalence classes) and 2 + 2 + 2 + 2 + 3 = 11 negative test cases
- (by separately testing representatives of every invalid class). In total, 14 test cases result from the 18 equivalence classes (table 5-7).
- The ideal case is that the identified classes (like equivalence classes in mathematics) are not overlapping (disjoint). This should be strived for, but it's not guaranteed by the partitioning technique.

<!-- p.134 -->
- Black Box Testing Techniques
- Table 5–7
- Parameter
- Further partitioning of the baseprice special extraprice extras discount result
Test
- price case
- equivalence classes of the parameter test cases of the function
- Calculate_price()
- NOT_VALID
- "abc"
- NOT_VALID
- NOT_VALID
- "abc"
- NOT_VALID
- NOT_VALID
- "abc"
- NOT_VALID
- NOT_VALID
- "abc"
- NOT_VALID
- NOT_VALID
- NOT_VALID
- "abc"
- NOT_VALID
For the valid equivalence classes, the same representative values were used to ensure that only the variance of one parameter triggers the reaction of the test object.
- Because four out of five parameters have only one valid equivalence class, only a few valid test cases result. There is no reason to reduce the number of test cases any further.
- After the test inputs have been chosen, the expected outcome must be identi­ fied for every test case. For the negative tests this is easy: The expected result is the corresponding error code or message. For the valid test cases, the expected outcome must be calculated (for example, by using a spreadsheet).
Definition of Test Exit Criteria
A test exit criterion for the test by equivalence class partitioning can be defined as the percentage of executed equivalence classes with respect to the total number of specified equivalence classes:
- EC-coverage = (number of tested EC/total number of EC) × 100%
In the example, 18 equivalence classes have been defined, but only 15 have been executed in the chosen test cases. Then the equivalence class coverage is 83%.
- EC-coverage = (15/18) × 100% = 83.33%

<!-- p.135 -->
- 5 Dynamic Analysis – Test Design Techniques
- All 18 equivalence classes are contained with at least one representative each in
- Example: these 14 test cases (table 5-7). Thus, executing all 14 test cases achieves 100%
- Equivalence class equivalence class coverage. If the last three test cases are left out, for example due coverage to time limitations (i.e., only 11 instead of 14 test cases are executed), all three invalid equivalence classes for the parameter discount are not tested and the coverage will be 15/18 (for example, 83.33%).
- The more thoroughly a test object should be tested, the higher you should
Degree of coverage defines
- plan the intended coverage. Before test execution, the predefined coverage test comprehensiveness
- serves as a criterion for deciding when the testing is sufficient, and after test execution, it serves as verification if the required test intensity has been achieved.
- If, in the previous example, the intended coverage for equivalence classes is defined as 80%, then this can be achieved with only 14 of the
- 18 tests. The test using equivalence class partitioning can be finished after
- 14 test cases. Thus, test coverage is a measurable criterion for ending testing.
- The previous example also shows how critical it is to identify the equivalence classes. If the equivalence classes have not been identified completely, then fewer representative values will be chosen for designing test cases, and fewer test cases will result. A high coverage is achieved, but it has been calculated based on an incorrect total number of equivalence classes. The supposed good result does not reflect the actual intensity of the testing. Test case identification using equivalence class partitioning is only as good as the analysis it is based on.
- The Value of the Technique
- Equivalence class partitioning is a systematic technique. It contributes to a test where specified conditions and restrictions are not overlooked. The technique also reduces the amount of unnecessary test cases. Unnecessary test cases are the ones that have data from the same equivalence classes and therefore result in equal behavior of the test object.
- Equivalence classes cannot be determined only for inputs and out­ puts of methods and functions. They can also be prepared for internal values and states, time-dependent values (for example, before or after an event), and interface parameters. The method can thus be used in any test level.
- However, only single input or output conditions are considered. Possi­ ble dependencies or interactions between conditions are ignored. If they

<!-- p.136 -->
- Black Box Testing Techniques are considered, this is very expensive, but it can be done through further partitioning of the equivalence classes and by specifying appropriate com­ binations. This kind of combination testing is also called domain analysis.
- However, in combination with fault-oriented techniques, like bound­ ary value analysis, equivalence class partitioning is a powerful technique.

#### Boundary Value Analysis
➞Boundary value analysis delivers a very reasonable addition to the test
- A reasonable extension cases that have been identified by equivalence class partitioning. Faults often appear at the boundaries of equivalence classes. This happens because boundaries are often not defined clearly or are misunderstood. A test with boundary values usually discovers failures. The technique can be applied only if the set of data in one equivalence class is ordered and has identifiable boundaries.
- Boundary value analysis checks the borders of the equivalence classes.
On every border, the exact boundary value and both nearest adjacent val­ ues (inside and outside the equivalence class) are tested. The minimal pos­ sible increment in both directions should be used. For floating-point data, this can be the defined tolerance. Therefore, three test cases result from every boundary. If the upper boundary of one equivalence class equals the lower boundary of the adjacent equivalence class, then the respective test cases coincide as well.
- In many cases there does not exist a "real" boundary value because the boundary value belongs to an equivalence class. In such cases, it can be sufficient to test the boundary with two values: one value that is just inside the equivalence class and another value that is just outside the equivalence class.
- Example:
For computing the discount on the sales price (table 5-1), four valid equivalence classes were determined and corresponding values chosen for testing the classes.
- Boundary values for
Equivalence classes 3 and 4 are specified with vEC3: 20000 < x  25000 and
- discount vEC4: x  25000. For testing the common boundary of the two equivalence classes (25000), the values 24999 and 25000 are chosen (to simplify the situation, it is assumed that only whole dollars are possible). The value 24999 lies in vEC3 and is the largest possible value in that equivalence class. The value 25000 is the least possible value in vEC4. The values 24998 and 25001 do not give any more information because they are further inside their corresponding equivalence classes. Thus, when are the values 24999 and 25000 sufficient and when should we additionally use the value 25001?

<!-- p.137 -->
- 5 Dynamic Analysis – Test Design Techniques
- It can help to look at the implementation. The program will probably contain
- Two or three tests the ➞instruction if (x < 25000)….10 Which test cases could find a wrong imple­ mentation of this condition? The test values 24999, 25000, and 25001 generate the truth-values true, false, and false for the IF statement and the corresponding program parts are executed. Test value 25001 does not seem to add any value because test value 25000 already generates the truth-value false (and thus the change to the neighbor equivalence class). Wrong implementation of the state­ ment if (x  25000) leads to the truth-values true, true, and false. Even here, a test with the value 25001 does not lead to any new results and can thus be omitted, because the test with value 25000 will lead to a failure and thus find the fault.
- Only a totally wrong implementation stating, for example, if (x <> 25000) and the truth-values true, false, and true can be found with test case value 25001. The values 24999 and 25000 deliver the expected results, that is, the same ones as with the correct implementation.
- Wrong implementation of the instruction in if (x > 25000) with false, false,
- Hint and true and in if (x  25000) with false, true, and true results in two or three dif­ ferences between actual and expected result and can be found by test cases with the values 24999 and 25000.
- To illustrate the facts, table 5-8 shows the different conditions and the truth- values of the corresponding boundary values.
- Table 5–8
- Implemented
- Remark
Table with three boundary
- condition values to test the condition
- True
- False
- False
- X < 25000 (correct)
- Expected result
- X  25000
- True
- True
- False
- 25000 finds the fault
- True
- False
- True
- X <> 25000
- 25001 find the fault
- False
- False
- True
- X > 25000
- 24999 and 25001 find the fault
- X  25000
- False
- True
- True
- All three values find the fault
- False
- True
- False
- X == 25000
- 24999 and 25000 find the fault
- It should be decided when a test with only two values is considered enough or when it is beneficial to test the boundary with three values. The wrong query in the example program, implemented as if (x <> 25000), can be
- If the programmer has written if (x  24999), there will be no semantic difference from if (x < 25000). However, the boundary values determined from analyzing the specification (24999, 25000, and 25001) do not test the implemented statement if
- (x  24999) completely. Incorrectly implementing if (x == 24999) would give the same result (true, false, false) for the three values. A code review could in this case find the discrepancy between specification and code.

<!-- p.138 -->
- Black Box Testing Techniques found in a code review because it does not check the boundary of a value area if (x < 25000) but instead checks whether two values are unequal.
However, this fault can easily be overlooked. Only with a boundary value test with three values can all possible wrong implementations of boundary conditions be found.
- Example:
A test involving an integer input value (see section 5.1.1) produces 5 new test cases, giving us a total of 12 test cases with the following input values:
- Integer input
- {"f",
- MIN_INT-1, MIN_INT, MIN_INT+1,
- -123,
- -1, 0, 1,
- 654,
- MAX_INT-1, MAX_INT, MAX_INT+1}
The test case with the input value -1 tests the maximum value of the equivalence class EC1: [MIN_INT, … 0[. This test case also verifies the smallest deviation from the lower boundary (0) of the equivalence class EC2: [0, …, MAX_INT]. Seen from
EC2, the value lies outside this equivalence class. Note that values above the uppermost boundary as well as beneath the lowermost boundary cannot always be entered due to technical reasons.
- Only test values for the input variable are given in this example. To complete the test cases for each of the 12 values, the expected behavior of the test object and the expected outcome must be specified using the test oracle. Additionally, the applicable pre- and postconditions are necessary.
- Here too we have to decide if the test cost is justified, and every boundary
- Is the test cost justified?
with the adjacent values must be tested with extra test cases. Test cases with val­ ues of equivalence classes that do not verify any boundary can be dropped. In the example, these are the test cases with the input values -123 and 654. It is assumed that test cases with values in the middle of an equivalence class do not deliver any new insight. This is because the maximum and the minimum values of the equiv­ alence class are already chosen in some test cases. In the example these values are
MIN_INT +1, 1, and MAX_INT-1.
For the example with the input data element customer given earlier, no
- Boundaries do not exist boundaries for the input domain can be found. The input data type is dis­
- for sets crete, that is, a set of the four elements (working person, student, trainee, and retired person). Boundaries cannot be identified here. A possible order by age cannot be defined clearly.
- Of course, boundary value analysis can also be applied for output equivalence classes.

<!-- p.139 -->
- 5 Dynamic Analysis – Test Design Techniques
- Test Cases
- Analogous to the test case determination in equivalence class partition, the valid boundaries inside an equivalence class may be combined as test cases.
- The invalid boundaries must be verified separately and cannot be com­ bined with other invalid boundaries.
- As described in the previous example, values from the middle of an equivalence class are, in principle, not necessary if the two boundary val­ ues in an equivalence class are used for test cases.
- Table 5-9 lists the boundary values for the valid equivalence classes for verifica­
Example: Boundary values for calculate_price()
- tion of the function calculate_price().
- Table 5–9
- Lower boundary value [Equivalence class]
- Parameter
Boundaries of the parameters
- Upper boundary value of the function
- 0-a ,[0, 0+, ..., MAX_DOUBLE-, MAX_DOUBLE], MAX_DOUBLE+ baseprice calculate_price()
- Same values as baseprice specialprice
- Same values as baseprice extraprice
- -1, [0, 1, 2], 3
- 2, [3, 4], 5
- 4, [5, 6, …, MAX_INT-1, MAX_INT], MAX_INT+1
- 0-,[0, 0+, ..., 100-, 100], 100+ discount a.
- The accuracy considered here depends on the problem (for example, a given tolerance) and the number representation of the computer.
- Considering only those boundaries that can be found inside equivalence classes, we get 4 + 4 + 4 + 9 + 4 = 25 boundary-based values. Of these, two (extras: 1, 3)
are already tested in the original equivalence class partitioning in the example before (test cases 1 and 2 in table 5-7). Thus, the following 23 boundary values must be used for new test cases:
- 0.00, 0.0111, MAX_DOUBLE-0.01, MAX_DOUBLE baseprice:
specialprice:
- 0.00, 0.01, MAX_DOUBLE-0.01, MAX_DOUBLE extraprice:
- 0.00, 0.01, MAX_DOUBLE-0.01, MAX_DOUBLE extras:
- 0, 2, 4, 5, 6, MAX_INT-1, MAX_INT discount:
- 0.00, 0.01, 99.99, 100.00
- As all values are valid boundaries, they can be combined into test cases
- (table 5-10).
- 11. For the test cases, 0.01 was assumed to be precise enough.

<!-- p.140 -->
- Black Box Testing Techniques
- The expected results of a boundary value test are often not clearly visible from the specification. The experienced tester must then define reasonable expected results for her test cases:
- Test case 15 verifies all valid lower boundaries of equivalence classes of the pa­ rameters of calculate_price(). The test case doesn't seem to be very realistic.12
This is because of the imprecise specification of the functionality, where no lower and upper boundaries are specified for the parameters (see below).13
- Test case 16 is analogous to test case 15, but here we test the precision of the cal­ culation.14
- Test case 17 combines the next boundaries from table 5-9. The expected result is rather speculative with a discount of 99.99%. A look into the specification of the method calculate_price() shows that the prices are added. Thus, it makes sense to check the maximal values individually. Test cases 18 to 20 do this. For the other parameters, we use the values from test case 1 (table 5-7). Further sen­ sible test cases result when the values of the other parameters are set to 0.00, in order to check if maximal values without further addition are handled correctly and without overflow.
- Analogous to test cases 17 to 20, test cases for MAX_DOUBLE should be run.
- For the still-not-tested boundary values (extras = 5, 6, MAX_INT-1, MAX_INT and discount = 100.00), more test cases are needed.
Boundary values outside the valid equivalence classes are not used here.
The example shows the detrimental effect of imprecise specifications on the test.15 If the tester communicates with the customer before deter­ mining the test cases, and the value ranges of the parameters can be specified more precisely, then the test will be less expensive. This is shown here.
- Remark: A test with 0.00 for the base price is reasonable, but it should be done in sys­ tem testing because for this input value, calculate price() is not necessarily respon­ sible for processing it.
- The dependence between the number of extras and extra price (if no extras are given, a price should not be displayed) cannot be checked through equivalence partitioning or boundary value analysis. This requires the use of cause-and-effect analysis (see section
- 5.1.4 and [Myers 79]).
- In order to exactly check the rounding precision, values like, for example, 0.005 are needed.
- And definitely for programming, too.

<!-- p.141 -->
- 5 Dynamic Analysis – Test Design Techniques
- Parameter
- Testcase baseprice specialprice extraprice extras discount result
- MAX_DOUBLE-0.01
- MAX_DOUBLE-0.01
- MAX_DOUBLE-0.01
- >MAX_DOUBLE
- MAX_DOUBLE-0.01
- >MAX_DOUBLE
- MAX_DOUBLE-0.01
- >MAX_DOUBLE
- MAX_DOUBLE-0.01
- >MAX_DOUBLE
Table 5–10
Further test cases for the function calculate_price()s
- The customer has given the following information:
- Early test planning— already during
- The base price is between 10000 and 150000.
specification—pays off
- The extra price for a special model is between 800 and 3500.
- There are a maximum of 25 possible extras, whose prices are between
- 50 and 750.
- The dealer discount is maximum 25%.
- After specifying the equivalence classes, the following valid boundary values result for the parameters:
baseprice:
- 10000.00, 10000.01, 149999.99, 150000.00 specialprice:
- 800.00, 800.01, 3499.99, 3500.00
- 50.00, 50.01, 18749.99, 18750.0016 extraprice:
extras:
- 0, 1, 2, 3, 4, 5, 6, 24, 25 discount:
- 0.00, 0.01, 24.99, 25.00
- All these values may be freely combined to test cases. One test case is needed for each value outside the equivalence classes. The following values must be considered:
baseprice:
- 9999.99, 150000.01 specialprice:
- 799.99, 3500.01 extraprice:
- 49.99, 18750.01 extras:
- -1, 26 discount:
- -0.01, 25.01
- The maximum price for extra items cannot be specified exactly because the depen­ dence between the number of extras and the total price cannot be considered. We used the value 25 × 750 = 18750. An extra price of 0 was not included as a further boundary value because the dependency of the number of extras and the total value of the extras cannot be checked with equivalence class partitioning or boundary value analysis.

<!-- p.142 -->
- Black Box Testing Techniques
Thus, we see that a more precise specification results in fewer test cases and clear prediction of the results.
- Adding the boundary values for the machine (MAX_DOUBLE, MIN_DOUBLE, etc.) is a good idea. This will detect problems with hardware restrictions.
- As discussed earlier, it must be decided if it is sufficient to test a boundary with two instead of three test data values. In the following hints, we assume that two test values are sufficient because there has been a code review and possible totally wrong value area checks have been found.
- For an input domain, the boundaries and the adjacent values outside the do­
- Hint for test case design main must be considered. Domain: [-1.0; +1.0], test data: -1.0, +1.0 and -1.001,
- by boundary analysis
+1.001.17
- If an input file has a restricted number of data records (for example, between 1 and 100), the test values should be 1, 100 and 0, 101.
- If the output domains serve as the basis, then this is the way to proceed: The output of the test object is an integer value between 500 and 1000. Test outputs that should be achieved: 500, 1000, 499, 1001. Indeed, it can be difficult to iden­ tify the respective input test data to achieve exactly the required outputs. Gene­ rating the invalid outputs may even be impossible, but you may find defects by thinking about it.
- If the permitted number of output values is to be tested, proceed just as with the number of input values: If outputs of 1 to 4 data values are allowed, the test out­ puts to produce are 1, 4 as well as 0 and 5 data values.
- For ordered sets, the first element and the last element are of special interest for the test.
- If complex data structures are given as input or output (for instance, an empty list or zero), tables can be considered as boundary values.
- For numeric calculations, values that are close together, as well as values that are far apart, should be taken into consideration as boundary values.
- For invalid equivalence classes, boundary value analysis is only useful when different exception handling for the test object is expected, depending on an equivalence class boundary.
- Additionally, extremely large data structures, lists, tables, etc. should be chosen.
For example, you should exceed buffer, file, or data storage boundaries, in order to check the behavior of the test object in extreme cases.
- For lists and tables, empty and full lists and the first and last elements are of in­ terest because they often show failures due to incorrect programming (Off-byone problem).
- The precision to be chosen depends on the specified problem.

<!-- p.143 -->
- 5 Dynamic Analysis – Test Design Techniques
- Definition of the Test Exit Criteria
- Analogous to the test completion criterion for equivalence class partition, an intended coverage of the boundary values (BVs) can also be predefined and calculated after execution of the tests.
- BV-Coverage = (number of tested BV / total number of BV) × 100%
- Notice that the boundary values, as well as the corresponding adjacent val­ ues above and below the boundary, must be counted. However, only dif­ fering values are used for the calculation. Overlapping values of adjacent equivalence classes are counted as only one boundary value because only one test case with the respective input value is used.
- The Value of the Technique
- Boundary value analysis should be used together with equivalence class
- In combination with partitioning because faults can be found more often at the boundaries of equivalence class the equivalence classes than far inside the classes. It makes sense to com­ partitioning bine both techniques, but the technique still allows enough freedom in selecting the concrete test data.
- The technique requires a lot of creativity to define appropriate test data at the boundaries. This aspect is often ignored because the technique appears to be very easy, even though determining the relevant boundaries is not at all trivial.

#### State Transition Testing
- In many systems, not only the current input but also the history of execu­
- Consider history tion or events or inputs influences computation of the outputs and how the system will behave. History of system execution needs to be taken into account. To illustrate the dependence on history, ➞state diagrams are used. They are the basis for designing the test (➞state transition testing).
- The system or test object starts from an initial state and can then comes into different states. Events trigger state changes or transitions. An event may be a function invocation. State transitions can involve actions.
- Besides the initial state, the other special state is the end state. ➞Finite state machines, state diagrams, and state transition tables model this behavior.
- A finite state machine is formally defined as follows: An abstract
Definition of a finite state
- machine for which the number of states and input symbols are both finite machine

<!-- p.144 -->
- Black Box Testing Techniques and fixed. A finite state machine consists of states (nodes), transitions (links), inputs (link weights), and outputs (link weights). There are a finite number of internal configurations, called states. The state of a system implicitly contains the information that has resulted from the earlier inputs and that is necessary to find the reaction of the system to new inputs.
- Example:
Figure 5-3 shows the popular example of a stack. The stack—for example, a dish stack in a heating device—can be in three different states: empty, filled, and full.
- Stack
- The stack is "empty" after initializing where the maximum height (Max) is defined (current height = 0). By adding an element to the stack (calling the func­ tion push), the state changes to "filled" and the current height is incremented. In this state further elements can be added (push, increment height) as well as with­ drawn (call of the function pop, decrement height). The uppermost element can also be displayed (call of the function top, height unchanged). Displaying does not alter the stack itself and therefore does not remove any element. If the current height is one less than the maximum (height = Max – 1) and one element is added to the stack (push), then the state of the stack changes from "filled" to
"full." No further element can be added. The condition (Max –1) is described as the guard for the transition between the initial and the resulting state. Appropri­ ate guards are illustrated in figure 5-3. If one element is removed (pop) from a stack in the "full" state, the state is changed back from "full" to "filled." A transi­ tion from "filled" to "empty" happens only if the stack consists of just one ele­ ment, which is removed (pop). The stack can only be deleted in the "empty" state.
- Figure 5–3 top
- State diagram of a stack pop [height > 1]
push* push [height < Max-1]
top initialize push
- [height = Max-1] push filled full empty pop [height = 1]
pop delete
- Start and end state
- Legend:
- State transition state
- Name

<!-- p.145 -->
- 5 Dynamic Analysis – Test Design Techniques
- Depending upon the specification, you can define which functions (push, pop, top, etc.) can be called for which state of the stack. You must still clarify what hap­ pens when an element is added to a "full" stack (push*). The function must work differently from the case of a just–"filled" stack. Thus, the functions must behave differently depending on the state of the stack. The state of the test object is a decisive element and must be taken into account when testing.18
- Here is a possible test case with pre- and postconditions for a stack that may
A possible concrete test case
- store text strings:
- Precondition:
- Stack is initialized, state is "empty"
- Input:
- Push ("hello")
- Expected reaction: The stack contains "hello"
- Postcondition:
- State of the stack is "filled"
- Further functions of the stack (showing the current level, showing the maximum level, enquiry if the stack is empty, etc.) are not considered in this example because they do not change the state of the stack.
- In state transition testing, the test object can be a complete system with dif­
The test object in state
- ferent system states as well as a class in an object-oriented system with dif­ transition testing ferent states. Whenever the input history leads to differing behavior, a state transition test must be applied.
- Different levels of test intensity can be defined for a state transition test. A mini­
Further test cases for the
- mum requirement is to get to all possible states. In the stack example, these states stack example are empty, filled, and full.19 With an assumed maximum height of 4, all three states are reached after calling the following functions:
- Test case 1:20 initialize [empty], push [filled], push, push, push [full].
- Yet, even not all the functions of the stack have been called in this test.
- Another requirement for the test is to invoke all functions. With the same stack as before, the following sequence of function calls is sufficient for compli­ ance with this requirement:
- Test case 2: initialize [empty], push [filled], top, pop [empty], delete.
- However, in this sequence, not all the states have been reached.
- Calling top and pop in the state "empty" have not been specified in the diagram (fig 5-3).
- This was done on purpose. They will first be taken into account in the extended state transition tree (see figure 5-5).
- To keep the test effort small, the maximum height of the stack should be not too high because the push function must be called a corresponding number of times to get to the "full" state.
- The following test cases are simplified to make them easy to understand.

<!-- p.146 -->
- Black Box Testing Techniques
A state transition test should execute all specified functions of a state at
- Test criteria least once. Compliance between the specified and the actual behavior of the test object can thus be checked.
- To identify the necessary test cases, the finite state machine is trans­
- Design a transition tree formed into a so-called transition tree, which includes certain sequences of transitions ([Chow 78]). The cyclic state transition diagram with poten­ tially infinite sequences of states changes to a transition tree, which corre­ sponds to a representative number of states without cycles. With this translation, all states must be reached and all transitions of the transition diagram must appear.
The transition tree is built from a transition diagram this way:
- The initial or start state is the root of the tree.
- For every possible transition from the initial state to a following state in the state transition diagram, the transition tree receives a branch from its root to a node, representing this next state.
- The process for step 2 is repeated for every leaf in the tree (every newly added node) until one of the following two end conditions is fulfilled:
- The corresponding state is already included in the tree on the way from the root to the node. This end condition corresponds to one execution of a cycle in the transition diagram.
- The corresponding state is a final state and therefore has no further transitions to be considered.
For the stack, the resulting transition tree is shown in figure 5-4.
- Eight different paths can be recognized from the root to each of the end nodes (leaves). Each path represents a test case, that is, a sequence of function calls. Thereby, every state is reached at least once, and every pos­ sible function is called in each state according to the specification of the state transition diagram.
- However, the transition tree doesn't show the appropriate guards, but they need to be taken care of when test cases are designed.
- In test case 1 (shown previously), the maximum assumed stack height is four and the guard condition for the transition from the filled to the full state when push is called is max. height (4) – 1 = 3. Three push calls are therefore necessary to pass from filled to full in the transition tree. In addition, another first push call serves to change the state from empty to filled. If no guard conditions are set in a transition tree (as in figures 5-4

<!-- p.147 -->
- 5 Dynamic Analysis – Test Design Techniques and 5-5), it looks like a single push call is sufficient to move from the filled to the full state.
- Figure 5–4 initial
- Transition tree for the stack example initialize empty delete deleted push filled top pop push push pop empty filled full filled filled pop push* top full full filled
- The transition tree shown in figure 5-4 includes all possible call sequences resulting from the state model shown in figure 5-3. In addition, the reac­ tion of the state machine for wrong usage must be checked, which means that functions are called in states in which they are not supposed to be called. Here again the remark that push needs to work differently depends on the state. If push is called in the "full" state, it cannot add an element to the stack but must leave it unchanged. A message may result, but this is not the same as a fault.
- It is a violation of the specification if functions are called in states
Incorrect use of functions
- where they should not be used (e.g., to delete the stack while in the "full" state). A robustness test must be executed to check how the test object works when used incorrectly. It should be tested to see whether unex­ pected transitions appear. The test can be seen as an analogy to the test of unexpected input values.
- The transition tree should be extended by adding a branch for every function from every node. This means that from every state, all the func­ tions should be executed or at least an attempt should be made to execute them (see figure 5-5).
- Producing an extended transition tree can help to find gaps in the specifications.

<!-- p.148 -->
- Black Box Testing Techniques
- Here, for example, the pop and top calls that weren't present in the state diagram in figure 5-3 (i.e., that weren't specified) have been added to the state "empty." It definitely makes sense to define which reactions to expect when trying pop and top calls for an empty stack. A reasonable reaction would be, for example, an error message.
- Figure 5–5
- Transition tree for the test  initial for robustness initialize empty delete
- FAILURE pop deleted push top
- FAILURE filled delete
- FAILURE pop top push push pop empty filled full filled filled delete pop push* top
- FAILURE full full filled
State transition testing is also a good technique for system testing when testing the graphical user interface (GUI) of the test object: The GUI usu­ ally consists of a set of screens and dialog boxes; between those, the user can switch back and forth (via menu choices, an OK button, etc.). If screens and user controls are seen as states and input reactions as state transitions, then the GUI can be modeled with a state diagram. Appropri­ ate test cases and test coverage can be identified by the state transition test­ ing technique described earlier.

<!-- p.149 -->
- 5 Dynamic Analysis – Test Design Techniques
- When testing the DreamCar GUI, it may look like this:
- Example:
Test of DreamCar-GUI
- Figure 5–6
GUI navigation as state
- graph
- The test starts at the DreamCar main screen (state 1). The action21 "Setup vehi­ cles" triggers the transition into the dialog "Edit vehicle" (state 2). The action
- "Cancel" ends this dialog and the application returns to state 1. Inside a state we can then use "local" tests, which do not change the state. These tests then verify the built-in functionality of the accessed screen. Navigation through arbitrarily complex chains of dialogs can then be modeled after this action. The state dia­ gram of the GUI ensures that all dialogs are included and verified in the test.
- The two-staged menu choice is seen here as one action.

<!-- p.150 -->
- Black Box Testing Techniques
Test Cases
To completely define a state-based test case, the following information is necessary:
- The initial state of the test object (component or system)
- The inputs to the test object
- The expected outcome or expected behavior
- The expected final state
Further, for each expected state transition of the test case, the following aspects must be defined:
- The state before the transition
- The initiating event that triggers the transition
- The expected reaction triggered by the transition
- The next expected state
It is not always easy to identify the states of a test object. Often, the state is not defined by a single variable but is rather the result from a constellation of values of several variables. These variables may be deeply hidden in the test object. Thus, the verification and evaluation of each test case can be very expensive.
- Evaluate the state transition diagram from a testing point of view when writing
- Hint the specification. If there are a high number of states and transitions, indicate the higher test effort and push for simplification if possible.
- Check the specification, as well, to make sure the different states are easy to identify and that they are not the result of a multiple combination of values of different variables.
- Check that the state variables are easy to display from the outside. It is a good idea to include functions that set, reset, and read the state for use during testing.
Definition of the Test Exit Criteria
Criteria for test intensity and for exiting can also be defined for state tran­ sition testing:
- Every state has been reached at least once.
- Every transition has been executed at least once.
- Every transition violating the specification has been checked.

<!-- p.151 -->
- 5 Dynamic Analysis – Test Design Techniques
- Percentages can be defined using the proportion of test requirements that were actually executed to possible ones, similar to the earlier described coverage measures.
- For highly critical applications, more stringent state transition test
- Higher-level criteria completion criteria can be defined:
- All combination of transitions
- All transitions in any order with all possible states, including multiple executions in a row
- But, achieving sufficient coverage is often not possible due to the large number of necessary test cases. Therefore, it is reasonable to set a limit to the number of combinations or sequences that must be verified.
- The Value of the Technique
- State transition testing should be applied where states are important and where the functionality is influenced by the current state of the test object.
- The other testing techniques that have been introduced do not support these aspects because they do not account for the different behavior of the functions in different states.
- In object-oriented systems, objects can have different states. The cor­
Especially useful for test of
- responding methods to manipulate the objects must then react according object-oriented systems
- to what state they are in. State transition testing is therefore more impor­ tant for object-oriented testing because it takes into account this special aspect of object orientation.

#### Logic-Based Techniques (Cause-Effect Graphing and

#### Decision Table Technique, Pairwise Testing)
- The previously introduced techniques look at the different input data inde­ pendently. The input values are each considered separately for generating test cases. Dependencies among the different inputs and their effects on the outputs are not explicitly considered for test case design.
- [Myers 79] describes a technique that uses the dependencies for iden­
Cause-effect graphing
- tification of the test cases. It is known as ➞cause-effect graphing. The logical relationships between the causes and their effects in a component or a system are displayed in a so-called cause-effect graph. The precondi­ tion is that it is possible to find the causes and effects from the specifica­ tion. Every cause is described as a condition that consists of input values
- (or combinations thereof). The conditions are connected with logical operators (e.g., AND, OR, NOT). The condition, and thus its cause, can be

<!-- p.152 -->
- Black Box Testing Techniques true or false. Effects are treated similarly and described in the graph (see figure 5-7).
- Example:
In the following example, we'll use the act of withdrawing money at an automated
- Cause-effect graph teller machine (ATM) to illustrate how to prepare a cause-effect graph. In order to get money from the machine, the following conditions must be fulfilled:22
- for an ATM
- The bank card is valid.
- The PIN is entered correctly.
- The maximum number of PIN inputs is three.
- There is money in the machine and in the account.
The following actions are possible at the machine:
- Reject card.
- Ask for another PIN input.
- "Eat" the card.
- Ask for an other amount.
- Pay the requested amount of money.
Figure 5-7 shows the cause-effect graph of the example.
- Figure 5–7
- Cause-effect graph  of the ATM
- Reject card
- Bankcard is valid
- Ask new
- PIN
- PIN is
Causes / Conditions
- Effects / Actions correct
- Eat card
- 3rd PIN- input
- Ask new amount
- Money available
- Pay money
- Legend: Negation logical AND
- Note: This is not a complete description of a real automated teller machine but just an example to illustrate the technique.

<!-- p.153 -->
- 5 Dynamic Analysis – Test Design Techniques
- The graph makes clear which conditions must be combined in order to achieve the corresponding effects.
- The graph must be transformed into a ➞decision table from which the test cases can be derived. The steps to transform a graph into a table are as fol­ lows:
- Choose an effect.
- Looking in the graph, find combinations of causes that have this effect and combinations that do not have this effect.
- Add one column into the table for every one of these cause-effect com­ binations. Include the caused states of the remaining effects.
- Check to see if decision table entries occur several times, and if they do, delete them.
- The objective for a test based on decision tables is that it executes "inter­
Test with decision tables
- esting" combinations of inputs—interesting in the sense that potential fail­ ures can be detected. Besides the causes and effects, intermediate results with their truth-values may be included in the decision table.
- A decision table has two parts. In the upper half, the inputs (causes) are listed; the lower half contains the effects. Every column defines the test situations, i.e., the combination of conditions and the expected effects or outputs.
- In the easiest case, every combination of causes leads to one test case.
- However, conditions may influence or exclude each other in such a way that not all combinations make sense. The fulfillment of every cause and effect is noted in the table with a "yes" or "no." Each cause and effect should at least once have the values "yes" and "no" in the table.
- Because there are four conditions (from "bank card is valid" to "money availa­
- Example: ble"), there are, theoretically, 16 (24) possible combinations. However, not all de­
Decision table for an ATM
- pendencies are taken into account here. For example, if the bank card is invalid, the other conditions are not interesting because the machine should reject the card.
- An optimized decision table does not contain all possible combinations, but the impossible or unnecessary combinations are not entered. The dependencies between the inputs and the results (actions, outputs) lead to the following opti­ mized decision table, showing the result (table 5-11).

<!-- p.154 -->
- Black Box Testing Techniques
- Table 5–11
Decision table
- TC1
- TC2
- TC3
- TC4
- TC5
- Optimized decision table
Conditions
- Bank card valid?
- N
- Y
- Y
- Y
- Y for the ATM
- PIN correct?
- N
- N
- Y
- Y
- Third PIN attempt?
- N
- Y
- Money available?
- N
- Y
Actions
- Reject card
- Y
- N
- N
- N
- N
- Ask for new PIN
- N
- Y
- N
- N
- N
- "Eat" card
- N
- N
- Y
- N
- N
- Ask for new amount
- N
- N
- N
- Y
- N
- Pay cash
- N
- N
- N
- N
- Y
Every column of this table is to be interpreted as a test case. From the table, the necessary input conditions and expected actions can be found directly. Test case 5 shows the following condition: The money is delivered only if the card is valid, the PIN is correct after a maximum of three tries, and there is money available both in the machine and in the account.
This relatively small example shows how more conditions or dependencies can soon result in large and unwieldy graphs or tables.
- From a decision table, a decision tree may be derived. The decision tree is analogous to the transition tree in state transition testing in how it's used.
- Every path from the root of the tree to a leaf corresponds to a test case.
Every node on the way to a leaf contains a condition that determines the further path, depending on its truth-value.
Test Cases
In a decision table, the conditions and dependencies for the inputs, the cor­
- Every column is a test case responding predicted outputs, and the results for this combination of inputs can be read directly from every column to form a test case. The table defines logical test cases. They must be fed with concrete data values in order to be executed, and necessary preconditions and postconditions must be defined.
Definition of the Test Exit Criteria
As with the previous methods, criteria for test completion can be defined
- Simple criteria for test exit relatively easily. A minimum requirement is to execute every column in the

<!-- p.155 -->
- 5 Dynamic Analysis – Test Design Techniques decision table by at least one test case. This verifies all sensible combina­ tions of conditions and their corresponding effects.
- The Value of the Technique
- The systematic and very formal approach in defining a decision table with all possible combinations may show combinations that are not included when other test case design techniques are used. However, errors can result from optimization of the decision table, such as, for example, when the input and condition combinations to be considered are (erroneously) left out.
- As mentioned, the graph and the table may grow quickly and lose readability when the number of conditions and dependent actions increases. Without adequate support by tools, the technique is then very difficult.
- Pairwise Combination Testing
- This test design technique can be used when interactions between different parameters are unknown. This is the opposite of cause-effect graphing, which is designed to cover explicitly known dependencies. Pairwise com­ bination testing has the objective of finding destructive interaction between presumably independent parameters (or parameters for which the specification does not include dependencies).
- The technique starts from the equivalence class table. For every equiv­ alence class,23 a representative value is chosen. Then, every representative for one class is combined with every representative for every other class
- (taking into account only pairs of combinations, not higher-level combi­ nations).
- After installation of the DreamCar subsystem, three parameters must be set: the operating system (Mac, Linux, or Windows), the language (German, Norwegian,
- English), and the screen size (small, large). If all combinations were chosen to test this, 3 × 3 × 2 = 18 test cases would result. However, choosing pair wise combi­ nations, we need only 9 test cases. Table 5-12 shows a possible solution.
- Or even only for every valid equivalence class.

<!-- p.156 -->
- Black Box Testing Techniques
- Table 5–12
Test case #
- OS
- Language
- Screen
- Pairwise combinations
- Mac
- German small
- Linux
- German large
- Windows
- German large
- Mac
- Norwegian large
- Linux
- Norwegian small
- Windows
- Norwegian small
- Mac
- English large
- Linux
- English small
- Windows
- English
- Choose freely
The solution shows that each operating system occurs with every possible lan­ guage and every possible screen size. Every language also occurs with every pos­ sible screen size and with every possible operating system. Finally, every possible screen size occurs with every language and with every operating system. But not every possible triple combination (such as Mac, English, small) occurs in the test.
Test case 9 is special: The combination of Windows and English is necessary, but any combinations with the screen size have already been covered in other test cases. Thus, the screen size can be freely chosen; for example, the most often occurring one can be used.
Pairwise combination tests will find any destructive interaction between supposedly independent parameters (provided the representative values chosen do this). Higher-level interactions will not necessarily be dis­ covered.
- The technique is not easy to apply manually, but tools are available
[URL: pairwise].
- The technique can be extended to cover higher levels of inter­ action.

#### Use-Case-Based Testing
With the increasing use of object-oriented methods for software develop­
- UML is widely used ment, the Unified Modeling Language (UML) ([URL: UML]) is used ever more frequently in practice. UML defines more than 10 graphical nota­ tions that can be used in all kinds of software development, not only object-oriented.

<!-- p.157 -->
- 5 Dynamic Analysis – Test Design Techniques
- There are many research projects and approaches to directly derive
- ➞Use case testing test cases from UML diagrams and to generate these tests more or less automatically. One current issue is model-based testing.24
- Requirements may be described as ➞use cases or business cases. They
Requirements identification
- may be given as diagrams. The diagrams help define requirements on a relatively abstract level by describing typical user-system interactions.
- Testers may utilize use cases to derive test cases.
- Figure 5-8 shows a use case diagram for part of the dialog with an
- ATM for withdrawing money.
- The individual use cases in this example are "Get money," "PIN query," and "Eat card." Relationships between use cases may be "include" and
- "extend." "Include" conditions are always used, and "extend" connections can lead to extensions of a use case under certain conditions at a certain point (extension point). Thus, the "extend" conditions are not always exe­ cuted; there are alternatives.
- Figure 5–8
- ATM - bank machine
Use case diagram for ATM
- get money payment unit
- "include" extension points client
- PIN query
- "extend" condition:
- {3rd wrong PIN input} eat card bank
- Use case diagrams mainly serve to show the external view of a system from
Showing an external view
- the viewpoint of the user or to show the relation to neighboring systems.
- Such external connections are shown as lines to actors (for example, the man symbol in the figure). There are further elements in a use case dia­ gram that are included in this discussion.
- ISTQB [URL: ISTQB] is defining a model-based testing add-on to the Foundation
- Level syllabus.

<!-- p.158 -->
- Black Box Testing Techniques
- For every use case, certain preconditions must be fulfilled to enable its
- Pre- and postconditions execution. A precondition for getting money at the ATM is, for example, that the bank card is valid. After a use case is executed, there are postcon­ ditions. For example, after successfully entering the correct PIN, it is pos­ sible to get money. However, first the amount must be entered, and it must be confirmed that the money is available. Pre- and postconditions are also applicable for the flow of use cases in a diagram, that is, the path through the diagram.
- Use cases and use case diagrams serve as the basis for determining test
- Useful for system and cases in use-case-based testing. As the external view is modeled, the tech­
- acceptance testing nique is very useful for both system testing and acceptance testing. If the diagrams are used to model the interactions between different subsystems, test cases can also be derived for integration testing.
- The diagrams show the "normal," "typical," and "probable" flows and
- Typical system use is tested often their alternatives. Thus, the use-case-based test checks typical use of a system. It is especially important for acceptance of a system that it runs as stable as possible in "normal" use. Thus, use-case-based testing is highly relevant for the customer and user and therefore for the developer and tester as well.
Test Cases
Every use case has a purpose and shall achieve a certain result. Events may occur that lead to further alternatives or activities. After the execution, there are postconditions. All of the following information is necessary for designing test cases and is thus available:
- Start situation and preconditions
- Possibly other conditions
- Expected results
- Postconditions
However, the concrete input data and results for the individual test cases cannot be derived directly from the use cases. The individual input and output data must be chosen. Additionally, each alternative contained in the diagram ("extend" relation) must be covered by a test case. The techniques for designing test cases on the basis of use cases may be combined with other specification-based test design techniques.

<!-- p.159 -->
- 5 Dynamic Analysis – Test Design Techniques
- Definition of the Test Exit Criteria
- A possible criterion is that every use case or every possible sequence of use cases in the diagram is tested at least once by a test case. Since alterna­ tives and extensions are use cases too, this criterion also requires their execution.
- The Value of the Technique
- Use-case-based testing is very useful for testing typical user-system inter­ actions. Thus, it is best to apply it in acceptance testing and in system test­ ing. Additionally, test specification tools are available to support this approach (section 7.1.4). "Expected" exceptions and special treatment of cases can be shown in the diagram and included in the test cases, such as, for example, entering a wrong PIN three times (see figure 5-8). However, no systematic method exists to determine further test cases for testing facts that are not shown in the use case diagram. The other test techniques, such as boundary value analysis, are helpful for this.
- Excursion
- This section definitely did not describe all black box test design techniques. We'll briefly describe a few more techniques here to offer some tips about their selection.
- Further techniques can be found in [Myers 79], [Beizer 90], [Beizer 95], and [Pol 98].
- ➞Syntax testing describes a technique for identifying test cases that can be
- Syntax test applied if a formal specification of the syntax of the inputs is available. Syntax testing would be used for testing interpreters of command languages, compilers, and protocol analyzers, for example. The syntax definition is used to specify test cases that cover both the compliance to and violation of the syntax rules for the inputs
- [Beizer 90].
- Random test
- ➞Random testing generates values for the test cases by random selection. If a statistical distribution of the input values is given (e.g., normal distribution), then it should be used for the selection of test values. This ensures that the test cases are preferably close to reality, making it possible to use statistical models for predicting or certifying system reliability [IEEE 982], [Musa 87].
- Smoke test
- The term smoke test is often used in software testing. A smoke test is commonly understood as a "quick and dirty" test that is primarily aimed at verifying the minimum reliability of the test object. The test is concentrated on the main functions of the test object. The output of the test is not evaluated in detail. It is checked only if the test object crashes or seriously misbehaves. A test oracle is not used, which contributes to making this test inexpensive and easy. The term smoke test is derived from testing old-fashioned electrical circuits because short circuits lead to smoke rising. A smoke test is often used to decide if the test object is mature enough to proceed with further testing designed with the more comprehensive test techniques. Smoke tests can also be used for first and fast tests of software updates.

<!-- p.160 -->
- 5.2 White Box Testing Techniques

#### General Discussion of the Black Box Technique
The basis of all black box techniques is the requirements or specifications
- Wrong specification of the system or its components and how they collaborate. Black box test­
- is not detected ing will not be able to find problems where the implementation is based on incorrect requirements or a faulty design specification because there will be no deviation between the faulty specification or design and the observed results. The test object will execute as the requirements or spec­ ifications require, even when they are wrong. If the tester is critical toward the requirements or specifications and uses "common sense", she may find wrong requirements during test design.
- Otherwise, to find inconsistencies and problems in the specifications, reviews must be used (section 4.1.2).
- In addition, black box testing cannot reveal extra functionality that
- Functionality that's not exceeds the specifications. (Such extra functionality is often the cause of
- required is not detected security problems.) Sometimes additional functions are neither specified nor required by the customer. Test cases that execute those additional functions are performed by pure chance if at all. The coverage criteria, which serve as conditions for test exit, are exclusively identified on the basis of the specifications or requirements. They are not based on unmen­ tioned or assumed functions.
- The center of attention for all black box techniques is the verification
- Verification of the of the functionality of the test object. It is indisputable that the highest pri­
- functionality ority is that the software work correctly. Thus, black box techniques should always be applied.

#### White Box Testing Techniques
The basis for white box techniques is the source code of the test object.
- Code-based testing
- Therefore, these techniques are often called structure-based testing techniques techniques because they are based on the structure (of the program). They are also called ➞code-based testing techniques. The source code must be available, and in certain cases, it must be possible to manipulate it, that is, to add code.
- The foundation of white box techniques is to execute every part of the
- All code should be executed code of the test object at least once. Flow-oriented test cases are identified, analyzing the program logic, and then they are executed. However, the expected results should be determined using the requirements or specifi­

<!-- p.161 -->
- 5 Dynamic Analysis – Test Design Techniques cations, not the code. This is done in order to decide if execution resulted in a failure.
- A white box technique can focus on, for example, the statements of the test object. The primary goal of the technique is then to achieve a previ­ ously defined coverage of the statements during testing, such as, for exam­ ple, to execute as many statements of the program as possible.
- These are the white box test case design techniques:
- ➞Statement testing
- ➞Decision testing or ➞branch testing
- Testing of conditions
- ➞Condition testing25
- ➞Multiple condition testing
- ➞Condition determination testing26
- ➞Path testing
- The following sections describe these techniques in more detail. The
- ISTQB Foundation Level syllabus describes only statement and branch or decision testing.

#### Statement Testing and Coverage
- This analysis focuses on each statement of the test object. The test cases
- Control flow graph is shall execute a predefined minimum quota or even all statements of the necessary test object. The first step is to translate the source code into a control flow graph. The graph makes it easier to specify in detail the control elements that must be covered. In the graph, the statements are represented as nodes
- (boxes) and the control flow between the statements is represented as edges (connections). If sequences of unconditional statements appear in the program fragment, they are illustrated as one single node because exe­ cution of the first statement of the sequence guarantees that all following statements will be executed. Conditional statements (IF, CASE) and loops
- (WHILE, FOR), represented as control flow graphs, have more than one edge going to the exit node.
- After execution of the test cases, it must be determined which state­ ments have been executed (section 5.2.6). When the previously defined
- Also called simple condition test or coverage.
- Also called minimal multicondition test/coverage, modified multiple condition test/ coverage, or MC/DC.

<!-- p.162 -->
- 5.2 White Box Testing Techniques coverage level has been achieved, the test is considered to be sufficient and will therefore be terminated. Normally, all instructions should be executed because it is impossible to verify the correctness of instructions that have not been executed.
The following example will clarify how to do this. We chose a very simple pro­
- Example gram fragment for this example. It consists of only two decisions and one loop (figure 5-9).
- Figure 5–9
- Control flow of a program a
- IF fragment b
- IF f
- DO k c g i
- WHILE h
- ENDIF
- Legend: d node, statement
- ENDIF e edge, control flow n name of edge
Test cases
In this example, all statements (all nodes) can be reached by a single test
- Coverage of the nodes of the case. In this test case, the edges of the graph must be traversed in this order:
- control flow a, b, f, g, h, d, e
After the edges are traversed in this way, all statements have been executed
- One test case is enough once. Other combinations of edges of the graph can also be used to achieve complete coverage. But the cost of testing should always be minimized, which means reaching the goal with the smallest possible number of test cases.
- The expected results and the expected behavior of the test object should be identified in advance from the specification (not the code!).
After execution, the expected and actual results, and the behavior of the test object, must be compared to detect any difference or failure.

<!-- p.163 -->
- 5 Dynamic Analysis – Test Design Techniques
- Definition of the Test Exit Criteria
- The exit criteria for the tests can be very clearly defined:
- ➞Statement coverage =
- (number of executed statements / total number of statements) × 100%
- Statement coverage is also known as C0-coverage (C-zero). It is a very
- C0-measure weak criterion. However, sometimes 100% statement coverage is difficult to achieve, as when, for instance, exception conditions appear in the pro­ gram that can be triggered only with great trouble or not at all during test execution.
- The Value of the Technique
- If complete coverage of all statements is required and some statements can­
Unreachable code can be
- not be executed by any test case, this may be an indication of unreachable detected source code (dead statements).
- If a condition statement (IF) has statements only after it is fulfilled
Empty ELSE parts are not
- (i.e., after the THEN clause) and there is no ELSE clause, then the control considered flow graph has a THEN edge, starting at the condition, with (at least) one node, but additionally a second outgoing ELSE edge without any interme­ diate nodes. The control flow of both of these edges is reunited at the ter­ minating (ENDIF) node. For statement coverage, an empty ELSE edge
- (between IF and ENDIF) is irrelevant. Possible missing statements in this program part are not detected by a test using this criterion!
- Statement coverage is measured using test tools (section 7.1.4).

#### Decision/Branch Testing and Coverage
- A more advanced criterion for white box testing is ➞branch coverage of the control flow graph; for example, the edges (connections) in the graph are the center of attention. This time, the execution of decisions is con­ sidered instead of the execution of the statement. The result of the deci­ sion determines which statement is executed next. This should be used in testing.
- If the basis for a test is the control flow graph with its nodes and edges,
➞branch or decision test
- then it is called a branch test or branch coverage. A branch is the connec­ tion between two nodes of the graph. In the program text, there are IF or
- CASE statements, loops, and so on, also called decisions. This test is thus called decision test or decision coverage. There may be differences in the

<!-- p.164 -->
- 5.2 White Box Testing Techniques degree of coverage. The following example illustrates this: An IF statement with an empty ELSE-part is checked. Decision testing gives 50% coverage if the condition is evaluated to true. With one more test case where the condition is false, 100% decision coverage will be achieved. For the branch test, which is built from the control flow graph, slightly different values result. The THEN part consists of two branches and one node, the ELSE part only of one branch without any node (no statement there). Thus, the whole IF statement with the empty ELSE part consists of three branches.
Executing the condition with true results in covering two of the three branches, that is, 66% coverage. (Decision testing gives 50% in this case).
Executing the second test case with the condition being false, 100% branch coverage and 100% decision coverage are achieved. Branch testing is dis­ cussed further a bit later.
- Thus, contrary to statement coverage, for branch coverage it is not
- Empty ELSE-parts are interesting if, for instance, an IF statement has no ELSE-part. It must be
- considered executed anyway. Branch coverage requires the test of every decision out­ come: both THEN and ELSE in the IF statement; all possibilities for the
CASE statement and the fall-through case; for loops, both execution of the loop body, bypassing the loop body and returning to the start of the loop.
Test Cases
In the example (figure 5-9), additional test cases are necessary if all
- Additional test cases branches of the control flow graph must be executed during the test. For
- necessary
100% statement coverage, a test case executing the following order of edges was sufficient:
- a, b, f, g, h, d, e
The edges c, i, and k have not been executed in this test case. The edges c and k are empty branches of a condition, while the edge i is the return to the beginning of the loop. Three test cases are necessary:
- a, b, c, d, e a, b, f, g, i, g, h, d, e a, k, e
All three test cases result in complete coverage of the edges of the control
- Connection (edge) coverage flow graph. With that, all possible branches of the control flow in the
- of the control flow graph source code of the test object have been tested.

<!-- p.165 -->
- 5 Dynamic Analysis – Test Design Techniques
- Some edges have been executed more than once. This seems to be redundant, but it cannot always be avoided. In the example, the edges a and e are executed in every test case because there is no alternative to these edges.
- For each test case, in addition to the preconditions and postcondi­ tions, the expected result and expected behavior must be determined and then compared to the actual result and behavior. Furthermore, it is reason­ able to record which branches have been executed in which test case in order to find wrong execution flows. This helps to find faults, especially missing code in empty branches.
- Definition of the Test Exit Criteria
- As with statement coverage, the degree of branch coverage is defined as fol­ lows:
- Branch coverage =
- (number of executed branches / total number of branches) × 100%
- Branch coverage is also called C1-coverage. The calculation counts only if
- C1-measure a branch has been executed at all. The frequency of execution is not rele­ vant. In our example, the edges a and e are each passed three times—once for each test case.
- If we execute only the first three test cases in our example (not the fourth one), edge k will not be executed. This gives a branch coverage of
- 9 executed branches out of 10 total:
- (9 / 10) × 100% = 90%.
- For comparison, 100% statement coverage has already been achieved after the first test case.
- Depending on the criticality of the test object, and depending on the expected failure risk, the test exit criterion can be defined differently. For instance, 85% branch coverage can be sufficient for a component of one project, whereas for a different project, another component must be tested with 100% coverage. The example shows that the test cost is higher for higher coverage requirements.
- The Value of the Technique
- Decision/branch coverage usually requires the execution of more test cases
More test cases necessary
- than statement coverage. How much more depends on the structure of the

<!-- p.166 -->
- 5.2 White Box Testing Techniques test object. In contrast to statement coverage, branch coverage makes it possible to detect missing statements in empty branches. Branch coverage of 100% guarantees 100% statement coverage, but not vice versa. Thus, branch coverage is a stronger criterion.
- Each of the branches is regarded separately and no particular combi­ nations of single branches are required.
- A branch coverage of 100% should be aimed for.
- Hint
- The test can only be categorized as sufficient if, in addition to all statements, every possible branch of the control flow, and thus every possible result of a de­ cision in the program text, is considered during test execution.
For object-oriented systems, statement coverage as well as branch coverage
- Inadequate for objectare inadequate because the control flow of the functions in the classes is
- oriented systems usually short and not very complex. Thus, the required coverage criteria can be achieved with little effort. The complexity in object-oriented sys­ tems lies mostly in the relationship between the classes, so additional ade­ quate coverage criteria are necessary in this case. As tools often support the process of determining coverage, coverage data can be used to detect notcalled methods or program parts.

#### Test of Conditions27
Branch coverage exclusively considers the logical value of the result of a
- Considering the complexity condition ("true" or "false"). Using this value, it is decided which branch
- of combined conditions in the control flow graph to choose and, accordingly, which statement is executed next in the program. If a decision is based on several (partial)
conditions connected by logical operators, then the complexity of the con­ dition should be considered in the test. The following sections describe dif­ ferent requirements and degrees of test intensity under consideration of combined conditions.
- In the ISTQB Certified Tester syllabus, condition test and multiple condition testing are mentioned only as examples of further structure-based techniques. These two tech­ niques, as well as condition determination testing, are described here anyway because they are effective techniques for testing conditions.

<!-- p.167 -->
- 5 Dynamic Analysis – Test Design Techniques
- Condition Testing and Coverage
- The goal of condition testing is to cause each ➞atomic (partial) condition in the test to adopt both a true and a false value.
- An atomic partial condition is a condition that has no logical opera­
Definition of an atomic
- tors such as AND, OR, and NOT but at the most includes relation symbols partial condition such as > and =. A condition in the source code of the test object can con­ sist of multiple atomic partial conditions.
- An example for a combined condition is x > 3 OR y < 5. The condition consists
- Example of two conditions (x > 3; y < 5) connected by the logical operator OR.
for combined conditions
- The goal of condition testing is that each partial condition (i.e., each individ­ ual part of a combined condition) is evaluated once, resulting in each of the log­ ical values. The test data x = 6 and y = 8 result in the logical value true for the first condition (x > 3) and the logical value false for the second condition (y < 5). The logical value of the complete condition is true (true OR false = true). The second pair of test data with the values x = 2 and y = 3 results in false for the first condi­ tion and true for the second condition. The value of the complete condition results in true again (false OR true = true). Both parts of the combined condition have each resulted in both logical values. The result of the complete condition, however, is equal for both combinations.
- Condition coverage is therefore a weaker criterion than statement or branch
- A weak criterion coverage because it is not required that different logical values for the result of the complete condition are included in the test.
- Multiple Condition Testing and Coverage
- Multiple condition testing requires that all true-false combinations of the
All combinations of the
- atomic partial conditions be exercised at least once. All variations should logical values be built, if possible.
- Four combinations of test cases are possible with the test data from the previous
- Continuation example for the two conditions (x > 3, y < 5):
of the example x = 6 (T), y = 3 (T), x > 3 OR y < 5 (T)
x = 6 (T), y = 8 (F), x > 3 OR y < 5 (T)
x = 2 (F), y = 3 (T), x > 3 OR y < 5 (T)
x = 2 (F), y = 8 (F), x > 3 OR y < 5 (F)
- The evaluation of the complete condition results in both logical values. Thus,
Multiple condition testing
- multiple condition testing meets the criteria of statement and branch coverage. It subsumes statement and
- is a more comprehensive criterion that also takes into account the complexity of branch coverage combined conditions. But this is a very expensive technique due to the growing

<!-- p.168 -->
- 5.2 White Box Testing Techniques number of atomic partial conditions that make the number of possible combina­ tions grow exponentially (to 2n, with n being the number of atomic partial con­ ditions).
A problem results from the fact that test data cannot always generate all
- Not all combinations are combinations.
- always possible
An example should clarify this. For the combined condition of 3x AND x<5 not
- Example for not feasible all combinations with the according values for the variable x can be produced be­
- combinations of partial cause the parts of the combined condition depend on each other:
- condition x = 4: 3  x (T), x < 5 (T), 3  x AND x < 5 (T)
x = 8: 3  x (T), x < 5 (F), 3  x AND x < 5 (F)
x = 1: 3  x (F), x < 5 (T), 3  x AND x < 5 (F)
x = ?: 3  x (F), x < 5 (F), combination not possible because the value x shall be smaller than 3 and greater than or equal to 5 at the same time.
Condition Determination Testing / Minimal Multiple Condition Testing
Condition determination testing eliminates the problems discussed previ­
- Restriction of the ously. Not all combinations must be included; however, include every pos­
- combinations sible combination of logical values where the modification of the logical value of an atomic partial condition can change the logical value of the whole combined condition. Stated in another way, for a test case, every atomic partial condition must have a meaningful impact on the result. Test cases in which the result does not depend on a change of an atomic partial condition need not be designed.
- Continuation
For clarification, we revisit the example with the two atomic partial conditions (x > 3, y < 5) and the OR-connection (x > 3 OR y < 5). Four combinations are
- of the example possible (22):
- 1) x = 6 (T), y = 3 (T), x > 3 OR y < 5 (T)
- 2) x = 6 (T), y = 8 (F), x > 3 OR y < 5 (T)
- 3) x = 2 (F), y = 3 (T), x > 3 OR y < 5 (T)
- 4) x = 2 (F), y = 8 (F), x > 3 OR y < 5 (F)
For the first combination, the following applies: If the logical value is wrongly cal­
- Changing a partial culated for the first condition (i.e., an incorrect condition is implemented), then
- condition without changing the fault can change the logical value of the first condition part from true (T) to
- the result false (F). But the result of the complete condition stays unchanged (T). The same applies for the second partial condition.

<!-- p.169 -->
- 5 Dynamic Analysis – Test Design Techniques
- For the first combination, incorrect results of each partial condition are masked because they have no effect on the result of the complete condition and thus failures will not become visible at the outside. Consequently, the test with the first combination can be left out.
- If the logical value of the first partial condition in the second test case is cal­ culated wrongly as false, then the result value of the combined condition changes from true (T) to false (F). A failure then becomes visible because the value of the combined condition has also changed. The same applies for the second partial condition in the third test case. In the fourth test case, an incorrect implementa­ tion is detected as well because the logical value of the complete condition changes.
- For every logical combination of the combined decision, it must be
Small number of test cases
- decided which test cases are sensitive to faults and for which combinations faults can be masked. Combinations where faults are masked need not be considered in the test. Here, the number of test cases is significantly smaller than in multiple condition testing.
- Test Cases
- For designing the test cases, it must be considered which input data leads to which result of the decisions or partial conditions and which parts of the program will be executed after the decision. The expected output and expected behavior of the test object should also be defined in advance in order to detect whether the program behaves correctly.
- Because of the weak significance, condition testing should not be used.
- Hint
- For complex conditions, condition determination testing should be applied be­ cause the complexity of the conditional expression is taken into account for test case design. The method also subsumes statement and branch coverage, which means they need not be checked in addition.
- However, it may be very expensive to choose the input values in such a way that a certain part of the condition gets the logical value required by the test case.
- Definition of the Test Exit Criteria
- Analogous to the previous techniques, the proportion between the exe­ cuted and all the required logical values of the (partial) condition (parts)
can be calculated. For the techniques, which concentrate on the complexity

<!-- p.170 -->
- 5.2 White Box Testing Techniques of the decisions in the source code, it is reasonable to try to achieve a com­ plete verification (100% coverage). If complexity of the decisions is not important in testing, branch coverage can be seen as sufficient.
The Value of the Technique
If complex decisions are present in the source code, they must be tested
- Complex conditions are intensively to detect possible failures. Combinations of logical expressions
- often defect prone are especially defect prone. Thus, a comprehensive test is very important.
However, condition determination testing is an expensive technique for test case design.
- It can be reasonable to split combined complex conditions into a tree structure
- Hint of nested simple conditions and then execute a branch coverage test for these sequences of conditions.
- The intensive test of complex conditions can possibly be omitted if they have been subjected to a review (section 4.1.2) in which the correctness is verified.
- Excursion
A disadvantage of condition testing is that it checks Boolean expressions only inside a statement (for example, IF statement). In the following example of a program frag­ ment, the following fact remains undetected: the IF condition actually consists of multiple parts and condition determination testing needs to be applied.
- Flag = (A || (B && C));
- If (Flag)
- ...; else
- ...;
This particular disadvantage can be circumvented if all Boolean expressions that occur are used as a basis for the creation of test cases.
- The compiler terminates
- Another problem occurs in connection with measuring the coverage of (partial) evaluation of expressions conditions. Some compilers shortcut the evaluation of the Boolean expression as soon as the total result of the decision is known. For instance, if the value FALSE has been detected for one of two condition parts of an AND-combination, then the complete condition is FALSE regardless of the result of the second condition part.
Some compilers even change the order of the evaluation, depending on the Boolean operators, to get the final result as quickly as possible and to be able to disregard any other partial conditions. Test cases that are supposed to achieve 100% cover­ age can be executed, but because of the shortened evaluation, this coverage cannot be verified.

<!-- p.171 -->
- 5 Dynamic Analysis – Test Design Techniques
- Path Testing and Coverage28
- Excursion:
All possible paths through a
- Until now, test case determination focused on the statements or branches of the con­ test object trol flow as well as the complexity of decisions. If the test object includes loops or rep­ etitions, the previous considerations are not sufficient for an adequate test. Path cov­ erage requires the execution of all different paths through the test object.
- To clarify the use of the term path, consider the control flow graph in figure 5-9.
- Example
- The program fragment represented by the graph contains a loop. This DO- for a path test
- WHILE loop is executed at least once. In the WHILE condition at the end of the loop, it is decided whether the loop must be repeated, that is, if a jump back to the start of the loop is necessary. When using branch coverage for test design, the loop has been considered in two test cases:
- Loop without repetition: a, b, f, g, h, d, e
- Loop with single return (i) and a single repetition: a, b, f, g, i, g, h, d, e
- Usually a loop is repeated more than once. Further possible sequences of branches through the graph of the program are as follows:
a, b, f, g, i, g, i, g, h, d, e a, b, f, g, i, g, i, g, i, g, h, d, e a, b, f, g, i, g, i, g, i, g, i, g, h, d, e etc.
- This shows that there are an indefinite number of paths in the control flow graph.
- Even with restrictions on the number of loop repetitions, the number of paths increases indefinitely (see also section 2.1.4).
- A path describes the possible order of single program parts in a program
- Combination of program parts fragment.
- Contrary to this, branches are viewed independently, each for itself.
- The paths consider dependencies between the branches, as for example with loops, at which one branch leads back to the beginning of another branch.
- In section 5.1.1 for the function calculate_price() of the VSR subsystem
- Example:
- DreamCar, test cases have been derived from valid and invalid equivalence
Statement and branch
- classes of the parameters. In the following code, test cases are evaluated by their coverage in VSR
- Path testing is not mentioned in the ISTQB Certified Tester Foundation Level syllabus.
- It is described here because it can be seen as a "further step" in statement and branch coverage and because the term is often misunderstood.

<!-- p.172 -->
- 5.2 White Box Testing Techniques ability to cover the source code, that is, execute respective parts of the method.
Branch coverage of 100% should be achieved to ensure that during test execution all branches have been executed at least once.
- For better understanding, the source code of the function from section 3.2.3 is repeated here:
- double calculate_price ( double baseprice, double specialprice, double extraprice, int extras, double discount)
- { double addon_discount;
double result;
if (extras >= 3) addon_discount = 10;
else if (extras >= 5) addon_discount = 15;
else addon_discount = 0;
if (discount > addon_discount)
addon_discount = discount;
result = baseprice /100.0*(100-discount)
- + specialprice
- + extraprice/100.0*(100-addon_discount); return (result);
- }
The control flow graph of the function calculate_price() is shown in figure 5-10.
- Figure 5–10
- Control flow graph of the a d
- IF (extras>=3) function calculate_price()
- THEN
- ELSE
- IF (extras>=5) b g e
- THEN
- ELSE c
- ENDIF h f
- ENDIF i j
- IF (discount> addon_discount)
- THEN k m
- Legend:
- ENDIF l node, statement n edge, control flow n name of edge

<!-- p.173 -->
- 5 Dynamic Analysis – Test Design Techniques
- In section 3.2.3, the following two test cases have been chosen:
- // testcase 01 price = calculate_price(10000.00,2000.00,1000.00,3,0);
test_ok = test_ok && (abs(price–12900.00) < 0.01);
- // testcase 02 price = calculate_price(25500.00,3450.00,6000.00,6,0);
test_ok = test_ok && (abs(price-34050.00) < 0.01);
- The test cases cause the execution of the following edges of the graph:
- Test case 01: a, b, c, j, m, n
- Test case 02: a, b, c, j, m, n
- The edges d, e, f, g, h, i, k, l have not been executed. The two test cases covered
43% branch coverage
- only 43% of the branches (6 out of 14). Test case 02 gives no improvement of the achieved coverage and is not necessary for branch coverage. However, considering the specification, test case 02 should have led to execution of more statements because a different discount should have been calculated (with five or more pieces of extra equipment).
- To increase test coverage, the following further test cases are specified:
- // testcase 03 price = calculate_price(10000.00,2000.00,1000.00,0,10);
test_ok = test_ok && (abs(price–12000.00) < 0.01);
- // testcase 04 price = calculate_price(25500.00,3450.00,6000.00,6,15);
test_ok = test_ok && (abs(price–30225.00) < 0.01);
- These test cases cause the execution of the following edges of the graph:
- Test case 03: a, d, g, h, i, j, k, l, n
- Test case 04: a, b, c, j, k, l, n
- These test cases lead to execution of further edges (d, g, h, i, k, and l) and thus
86% path coverage achieved
- increase branch coverage to 86%. Edges e and f have not yet been executed.
- Before trying to reach the missing edges by further test cases, the conditions
Evaluation of the conditions
- of the IF statements are analyzed more closely, that is, the source code is analyzed in order to define further test cases. To get to the edges e and f, the result of the first condition (extras  3) must be false in order to execute the ELSE-part. In this
- ELSE-part, the condition (extras  5) must be true. Therefore, a value has to be found that meets the following condition:
- ¬(extras 3) AND (extras 5)
- No such value exists and the missing edges can never be reached. The source code contains a defect.

<!-- p.174 -->
- 5.2 White Box Testing Techniques
- Example:
This example should clarify the relationship between statement, branch, and path
- Relationship between coverage as well. The test object consists of altogether three IF statements; two are nested and the third is placed separately from the others (figure 5-10).
- the measures
- All statements (nodes) are executed by the following sequence of edges in the graph:
- a, b, c, j, k, l, n a, d, e, f, i, j, k, l, n a, d, g, h, i, j, k, l, n
These sequences are sufficient to achieve 100% statement coverage. But not all branches (edges) have been covered yet. The edge m is still missing. An execution sequence might look like this:
- a, b, c, j, m, n
This new sequence can replace the first execution sequence shown previously.
With the resulting three test cases, which result in these three execution sequences, 100% branch coverage is achieved.
- Further paths
- But, even for this simple program fragment, there are still possibilities to trav­ erse the graph differently and thus take care of all paths through the graph. Until
- through the graph now, the following paths have not been executed yet:
- a, d, e, f, i, j, m, n a, d, g, h, i, j, m, n
Altogether, six different paths through the source code result (the three possible paths through the graph before edge j multiplied by two for the two possible paths after edge j). There is the precondition that the conditions are independent from each other and the edges can be combined freely.
If there are loops in the source code, then every possible number of loop repetitions is counted as a possible path through the program fragment. It is obvious that 100% path coverage in testing is not feasible for a nontrivial program.

#### Further White Box Techniques
In addition to the most common techniques described here, there are a number of other white box test techniques that can be used for evaluating test objects. You can find out more about them in [Myers 79], [Beizer 90], and [Pol 98]. The following section describes one technique in a little more detail.

<!-- p.175 -->
- 5 Dynamic Analysis – Test Design Techniques
- Excursion
- A number of techniques use the flow of data through the test object as the basis for
Data-flow-based techniques
- identifying test cases. Primarily, the data usages in the test object are verified. The use of each variable is analyzed, whereby the definitions of and read/write access to variables are distinguished from each other. These techniques may find faults where a value of a variable in the test object causes failures when it is used in other places. Furthermore, the technique verifies whether the value of a variable is used to create other variables or if it is used to calculate the logical value of a condition.
- This information allows defining various data flow criteria, which can then be cov­ ered by test cases. A detailed description of data-flow-based techniques can be found in [Clarke et al. 85].

#### General Discussion of the White Box Technique
- The basis for all of the white box techniques described is the source code.
Determine the test intensity
- Adequate test case design techniques can be chosen and applied depending on the complexity of the program structure. The intensity of the test depends on the source code and the selected technique.
- The white box techniques we've described are appropriate for the
Useful for lower test levels
- lower test levels. For example, it is not very reasonable to require coverage of single statements or branches in a system test because system testing is not the right method to check single statements or conditions in the code.
- The concept of coverage can be applied to other test levels above the
Coverage is desirable even
- code level. For example, during an integration test, we can assess what at higher test levels percentage of modules, components, or classes are executed during the test. This results in module, component, or class coverage. The required percentage value can be determined in advance and checked during test execution.
- Missing implementation of requirements is impossible to find for
"Missing source code"
- white box techniques. White box techniques can verify only code that is not considered exists, that is, requirements that are implemented in the program, not code that should be there but isn't. Thus, other test design techniques are required to find omissions.

#### Instrumentation and Tool Support
- Code-based white box techniques require that different program parts are
- Determination of the executed and that conditions get different logical values. To be able to executed program parts
- evaluate the test, it must be determined which program parts have already been executed and which haven't. To do this, the test object must be instrumented at strategically relevant spots before test execution.
- ➞Instrumentation often works this way: The tool inserts counters in the

<!-- p.176 -->
- 5.3 Intuitive and Experience-Based Test Case Determination program and initializes them with zero. During program execution, the counters are incremented when they are passed. At the end of the test exe­ cution, the counters contain the number of passes through the correspond­ ing program parts. If a counter remained zero during the test, then the cor­ responding program part has not been executed.
- The instrumentation, the evaluation of the test runs, and the calcula­
- Use tools tion of the achieved coverage should not be done manually because this would require too many resources and a manual instrumentation is error prone. Numerous tools perform these tasks (see section 7.1.4). These tools are important for white box testing because they increase productivity and indirectly improve the quality of the test object.

#### Intuitive and Experience-Based Test Case

#### Determination
Besides the systematic approaches, intuitive determination of test cases should be performed. The systematically identified test cases may be sup­ plemented by test cases designed using the testers' intuition. The tech­ niques are also called experience based because they depend on the expe­ rience of the testers. Intuitive testing can detect faults overlooked by systematic testing. It is therefore always advisable to perform additional intuitive testing.
- The basis of this method is the skill, experience, and knowledge of the
- Intuitive skill and experience tester to select test cases that uncover expected problems and their symp­
- of the testers toms (failures). A systematic approach is not used. The test cases are based on where faults have occurred in the past or the tester's ideas of where faults might occur in the future. This type of test case design is also called
➞error guessing and is used very often in practice.
- Knowledge in developing similar applications and using similar tech­ nologies should also be used when designing test cases, in addition to experience in testing. If, for example, failures were found in previous pro­ jects in which a certain programming language was used, it is reasonable to use those failures when you are designing the tests in the actual project if you are using the programming language that caused the failures. One technique for intuitive testing, exploratory testing, will be discussed in more detail.
- If the documents, which form the basis for test design, are of low qual­
- Exploratory testing ity, are obsolete, or do not exist at all, so-called exploratory testing may

<!-- p.177 -->
- 5 Dynamic Analysis – Test Design Techniques help. In the extreme case, only the program exists. The technique is also applicable when time is severely restricted because it uses much less time than other techniques. The approach is mainly based on the intuition and experience of the tester.
- The test activities in exploratory testing are executed nearly in parallel.
- The approach
- The structured test process is not applied. An explicit previous planning of of exploratory testing the test activities is not done. The possible elements of the test object (its specific tasks and functions) are "explored." It is then decided which parts will be tested. Only a few test cases are executed and their results are ana­ lyzed. By executing the test cases, the "unknown" behavior of the test object will be determined further. Anything considered "interesting," as well as other information, is then used to determine the next test cases. In this step-by-step manner, knowledge about the test object under test is collected. It becomes clearer what the test object does and how it works, which quality problems there could be, and which expectations to the pro­ gram should be fulfilled. One result of exploratory testing may be that it becomes clear which test techniques can be applied if there is time left in the project.
- It makes sense to restrict exploratory testing to certain elements of the
- Test charter program (certain tasks or functions). The elements are further decom­ posed. The term test charter is used for such smaller parts. It should not take more than one or two hours to test a test charter. When executing test charters, the following questions are of interest:
- Why? What is the goal of the test run?
- What? What is to be tested?
- How? Which testing method should be used?
- What? What kind of problems should be found?
- The generic ideas of exploratory testing are as follows:
- Main features of exploratory testing
- Results of one test case influence the design and execution of further test cases.
- During testing, a "mental" model of the program under test is created.
- The model contains how the program "works" and how it behaves or how it should behave.
- The test is run against this model. The focus is to find further aspects and behaviors of the program that are still not part of the "mental"
model or are differing from aspects found before.

<!-- p.178 -->
- 5.3 Intuitive and Experience-Based Test Case Determination
- Neither black box
All the approaches for intuitive test case determination cannot be associ­ ated explicitly with white box or black box techniques because neither the
- nor white box requirements nor the source code are exclusively the basis for the consid­ erations and tests. They should be applied more in the higher test levels. In the lower ones, usually sufficient information such as source code or detailed specification is accessible for applying systematic techniques.
- Intuitive test case determination should not be applied as the primary
- Not to be used as first or only testing technique. Instead, this technique should be used complete the test
- technique cases and to support the systematic test design techniques.
Test Cases
Knowledge for determination of additional test cases can be drawn from many sources.
- Example:
In the development project for the CarConfigurator, the testers are very familiar
- Tester knowledge for with the previous system. Many of them have tested this system before. They know the weaknesses the system had and they know the problems the car dealers
- the CarConfigurator had with the operation of the old software (from hotline data and from discus­ sions with car salespeople). Employees from the marketing department know for the business-related test which vehicles in which configurations are sold often and which theoretically possible combinations of extra equipment might not even be shippable. They use this experience to intuitively prioritize the systemat­ ically identified test cases and to complete them by additional test cases. The test manager knows which of the developer teams act under the most severe time pressure and even work on weekends. Hence, she will test the components from these teams more intensively.
Testers should use all their knowledge to find additional test cases. Natu­
- Using all knowledge rally, the pre- and postconditions, the expected outcomes, and the expected behavior of the test object must be defined in advance for intui­ tive testing as well.
- Because extensive experience is often only available in the minds of the experi­
- Hint enced testers, maintaining a list with possible errors, faults, and suspicious situ­ ations might be very helpful. Frequently occurring errors, faults, and failures are noted in the list and are thus available to all the testers. With the help of the possible trouble areas and critical situations that have been identified, additio­ nal test cases can be designed.

<!-- p.179 -->
- 5 Dynamic Analysis – Test Design Techniques
- The list may even be beneficial to developers because it indicates in advance what potential problems and difficulties might occur. These can be considered during implementation and thus serve for error prevention.
- Definition of the Test Exit Criteria
- Unlike with the systematic techniques, a criterion for termination cannot
- A test exit criterion be specified. If the previously mentioned list exists, then a certain com­ is not definable pleteness can be verified against the list.
- The Value of the Technique
- Intuitive test case determination and exploratory testing can often be used
- Mostly successful with good success. They are a sensible addition to systematic techniques.
in finding more defects
- The success and effectiveness of this approach depend very much on test­ ers' skill and intuition and their previous experience with similar applica­ tions and the technologies used. Such approaches can also contribute to finding holes and errors in the risk analysis. If intuitive testing is applied in addition to systematic testing, inconsistencies in the test specification not previously detected can be found. Intensity and completeness of intu­ itive and exploratory test design cannot be measured.

#### Summary
- This chapter has introduced a number of techniques for testing of soft­
- Which technique ware.29 The question is, When should each technique be applied? The fol­ and when to use it lowing list includes answers to this question and presents a reasonable approach. The general goal is to identify sufficiently different test cases in order to be able to find existing faults with a certain probability and with as little effort as possible. The techniques for test design should therefore be chosen appropriately.
- However, before designing a test, you should check some factors that have considerable influence on the selection or even prescribe the applica­ tion of certain test methods. The selection of techniques can depend on the following different circumstances and conditions:
- There exist other techniques not described in this book. This applies especially to inte­ gration testing, testing of distributed applications, and testing of real-time and embed­ ded systems. Some of these techniques are part of the Advanced Level Tester certification scheme. More information can be found in [Bath 08].

<!-- p.180 -->
- Summary
- The kind of test object
- The complexity of the program text can vary considerably. Depending on this, adequate test techniques should be chosen. If, for example, decisions in the program are combined from several atomic conditions, branch coverage is not sufficient. A suitable technique to check the conditions should be chosen depending on the criticality and the risk in case of failure.
- Formal documentation and the availability of tools
- If specification or model information is available in a formal docu­ ment, it can be fed directly into test design tools, which then derive test cases. This very much decreases the effort required to design the tests.
- Conformance to standards
- Industry and regulatory standards may require use of certain test tech­ niques and coverage criteria. Compliance to such standards is often mandatory for safety-critical software or when high reliability is required.
- Tester experience
- Tester experience may lead to the choice of special techniques. A tester will, for example, reuse techniques that have led to finding serious faults earlier.
- Customer wishes
- The customer may require the use of specific test techniques and even the test coverage to be achieved. This has the advantage that at least these techniques will be applied during development. This may lead to fewer failures in acceptance testing.
- Risk assessment
- The expected risk dictates more or less the test activities, that is, the choice of techniques and the intensity of the execution. Risk-prone areas should be tested more thoroughly.
- Additional factors
- Finally, there are factors like the availability of the specification and other documentation, the knowledge and skill of the test personnel, time and budget, the test level, and previous experience with what kind of defects occur most often and with which test techniques these have been found. They can all have a large influence on selecting the testing techniques.

<!-- p.181 -->
- 5 Dynamic Analysis – Test Design Techniques
- Test design techniques cannot be specified in a standard way. Their selec­ tion should always be based on a thoughtful decision. The following list should help in selecting the most applicable test technique.
- The system functioning correctly is certainly of great relevance. The
- Testing functionality functionality of the test object must be sufficiently verified. The devel­ opment of all test cases, regardless of which technique or procedure was used, includes determining the expected results and reactions of the test object. This ensures a verification of the functionality for every evaluation of the test cases. Comparing the actual with the expected outputs and reactions contains a verification of the functionality.
- When you are designing test cases, equivalence class partitioning in
Equivalence class partition
- combination with boundary value analysis should be applied for every combined with boundary
- test object. When you are executing these test cases, you should use the value analysis appropriate tools for measuring code coverage to find the test coverage already achieved (see section 7.1.4).
- If different states have an influence on the operating sequence in the
Consider execution history
- test object, state transition testing must be applied. Only state transi­ tion testing verifies the cooperation of the states, transitions, and the corresponding behavior of the functions adequately.
- If dependencies between the input data are given and must be taken care of in the test, these dependencies can be modeled using cause- effect graphs or decision tables. The corresponding test cases can be taken from the decision table.
- If there are many parameters or settings with unknown dependencies, use pairwise testing for them.
- For system testing, use cases (displayed in use case diagrams) can be applied as a basis for designing test cases.
- In component and integration testing, coverage measurements should be included with all black box techniques. The parts of the test object still not executed should then be specifically tested with a white box test design technique. Depending on the criticality and nature of the test object, appropriate extensive white box technique must be selected.
- The minimum criterion should be 100% branch coverage. If complex
- Minimum criterion: decisions exist in the test object, then condition determination testing branch coverage is the appropriate technique to find faulty decisions.
- In measuring coverage, loops should be repeated more than once. For critical parts of the system, the loops must be verified using the appro­ priate methods (boundary interior-path test and structured path test
- [Howden 75]).

<!-- p.182 -->
- Summary
- Complete path coverage of a test object is usually not achievable. It should be considered a mere theoretical measure and is of little practi­ cal importance because of the great cost and because it is impossible to achieve for programs with loops. It is very seldom used in practice.
- It is sensible to apply white box techniques at lower test levels while black box techniques can be applied in all test levels, especially the higher ones.
- Intuitive determination of test cases should not be ignored. It is a good supplement to systematic test design methods.
- Testing always comprises the combination of different techniques because no
- Hint testing technique exists that covers all aspects to be considered in testing equally well.
- The criticality and the expected risk in case of failure guide the selection of the testing techniques and the intensity of the execution.
- The basis for the selection of the white box technique is the structure of the test object. If, for example, no complex decisions exist in the test object, the use of condition determination testing makes no sense.

<!-- p.183 -->
- 5 Dynamic Analysis – Test Design Techniques
