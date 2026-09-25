# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 9: Functional Testing

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 254–296 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.254 -->

#### Functional Testing
- The test of a first-rate intelligence is the ability to hold two opposed ideas in the mind at the same time, and still retain the ability to function.
- — F. Scott Fitzgerald

#### FUNCTIONAL TESTING CONCEPTS OF HOWDEN
William E. Howden developed the idea of functional testing of programs while visiting the International Mathematics and Statistics Libraries (IMSL) in Houston in
1977–1978. IMSL is presently known as Visual Numerics (http://www.vni.com/).
The IMSL libraries are a comprehensive set of mathematical and statistical functions that programmers can embed into their software applications. IMSL uses proven technology that has been thoroughly tested, well documented, and continuously maintained. Howden applied the idea of functional testing to programs from edition 5 of the IMSL package. The errors he discovered can be considered to be of some subtlety to have survived to edition 5 status [1].
- A function in mathematics is defined to be a set of ordered pairs (Xi, Yi), where Xi is a vector of input values and Yi is a vector of output values. In functional testing, a program P is viewed as a function that transforms the input vector Xi into an output vector Yi such that Yi = P (Xi).

**Examples**
- 1. Let Y1 = √
- X1. Here, P is a square-root computing function which calcu- lates the squareroot Y1 of nonnegative integer X1. The result is assigned to Y1.
- 2. Let Y2 = C_compiler(X2). The program P is viewed as a C_compiler function that produces object code from C program X2. The object code is held in Y2.
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.255 -->
- 9.1 FUNCTIONAL TESTING CONCEPTS OF HOWDEN
- 3. Let Y3 = TelephoneSwitch(X3). A telephone switch program P produces a variety of tones and voice signals represented by the vector
- Y3 = {idle, dial, ring, fast busy, slow busy tone, voice} by processing input data represented by the vector
- X3 = {off hook, on hook, phone number, voice}.
- 4. Let Y4 = sort(X4). The program P in this example is an implementation of a sorting algorithm which produces a sorted array Y4 from the input vector
- X4 = {A, N}, where A is the array to be sorted and N is the number of elements in A.
- The above four examples suggest that sometimes it is easy to view a program as a function in the mathematical sense and sometimes it is more difficult. It is easier to view a program as a function when the input values are algorithmically, or mathematically, transformed into output values, such as in the first and the fourth examples above. In the fourth example, Y4 is a certain permutation of the input array A. It is more difficult to view a program as a function when the input values are not directly transformed into the output values. For instance, in the third example above, an off-hook input is not mathematically transformed into a dial tone output. In functional testing we are not concerned with the details of the mechanism by which an input vector is transformed into an output vector. Instead, a program is treated as a function in the general sense.
- Three key elements of a function are its input, output, and expected transformation of input to output. Ignoring the details of the actual transformation of input to output, we analyze the domains of the input and the output variables of programs to generate test data. The four key concepts in functional testing [2] are as follows:
- Precisely identify the domain of each input and each output variable.
- Select values from the data domain of each variable having important properties.
- Consider combinations of special values from different input domains to design test cases.
- Consider input values such that the program under test produces special values from the domains of the output variables.
One can identify the domain of an input or an output variable by analyzing the requirements specification and the design documents. In the following sections, we discuss Howden's method for selecting test data from the domains of input and output variables.

<!-- p.256 -->
- FUNCTIONAL TESTING

#### Different Types of Variables
In this section, we consider numeric variables, arrays, substructures, and subroutine arguments and their important values. These types of variables are commonly used as input to and output from a large number of systems for numeric calculations.
The MATLAB package and a number of tax filing software systems are examples of such systems.
- The domain of a numeric variable is specified in one of two

**Numeric Variable** ways as follows:
- A set of discrete values: An example of this type of domain is MODE =
- {23, 79} from the Bluetooth specification. The variable MODE is a numeric variable which takes one of the two values from the set {23, 79}. The
- MODE value is used in a modulo operation to determine the channel fre- quency for packet transmission.
- A few contiguous segments of values: As an example, the gross income input to a tax filing software for a person or company is specified as a value from the range {0, . . . , ∞}. Each contiguous segment is characterized by a minimum (MIN) value and a maximum (MAX) value.
Example: The inputs and the output variables of the frequency selection box (FSB) module of the Bluetooth wireless communication system are shown in
Figure 9.1. Bluetooth communication technology uses a frequency hopping spread-spectrum technique for accessing the wireless medium. A piconet channel is viewed as a possibly infinite sequence of slots, where one slot is 625 μs long.
The frequency on which a data packet will be transmitted during a given slot is computed by the FSB module illustrated in Figure 9.1. The FSB module accepts three input variables MODE, CLOCK, and ADDRESS and generates values of the output variable INDEX. All four are numeric variables. The domains of these variables are characterized as follows:
- MODE: The domain of variable MODE is the discrete set {23, 79}.
- CLOCK: The CLOCK variable is represented by a 28-bit unsigned number with MIN = 0x0000000 and MAX = 0xFFFFFFF. The smallest increment
- Mode: {23, 79}
- Lower 28 bits
48-bit Address
- Frequency selection box
28-bit Clock
- Index: 0–78 or
- Upper 27 bits
Figure 9.1
- Frequency selection box of Bluetooth specification.

<!-- p.257 -->
- 9.1 FUNCTIONAL TESTING CONCEPTS OF HOWDEN in CLOCK represents the elapse of 312.5 μs. The FSB module uses the upper 27 bits of the 28-bit CLOCK in frequency calculations.
- ADDRESS: The ADDRESS variable is represented by a 48-bit unsigned number. The FSB module uses the lower 28 bits of the 48-bit ADDRESS.
- Therefore, the range of ADDRESS from the viewpoint of the FSB module is specified as follows:
- MIN = 0xyyyyy0000000, where yyyyy is a 20-bit arbitrary value.
- MAX = 0xzzzzzFFFFFFF, where zzzzz is a 20-bit arbitrary value.
- INDEX: This variable assumes values in a given range as specified in the following:
- MIN = 0.
- MAX = 22 if MODE = 23.
- MAX = 78 if MODE = 79.
- Having characterized the domain of a numeric variable as a discrete set of values or as a set of contiguous segments, test data are chosen by applying different selection criteria depending upon the use of those variables, namely, (i) input, (ii) output, (iii) dualuse, and (iv) multipletype. A dual-use variable is one that holds an input to the system under test at the beginning of system execution and receives an output value from the system at some point thereafter. A multiple-type variable is one that can hold input (or even output) values of different types, such as numeric and string, at different times. In this section we give an example of such a variable from a real-life system. Next, we explain the four selection criteria.
- 1. Selection Criteria for Input Variables: If the input domain is a discrete set of values, then tests involving each value are performed. The domain of the input variable MODE in Figure 9.1 consists of the set {23, 79}. The
- FSB module is tested at least once with MODE = 23 and at least once with MODE = 79. If the domain of a variable consists of one or more segments of values, then test data are selected as follows:
- Consider the minimum value of a segment.
- Consider the maximum value of a segment.
- Consider a typical representative value in a segment.
- Consider certain values which have special mathematical properties.
- These values include 0, 1, and real numbers with small absolute values.
- Consider, if possible, values lying outside a segment. Here the idea is to observe the behavior of the program in response to invalid input.
- In case the conceptual minimum (maximum) of a variable is −∞(+∞), then a large negative (positive) value is chosen to represent −∞(+∞).
- 2. Selection Criteria for Output Variables: If the domain of an output vari- able consists of a small set of discrete values, then the program is tested with input which results in the generation of each of the output values.
- The output variable of the frequency hopping box in Figure 9.1 has a

<!-- p.258 -->
- FUNCTIONAL TESTING domain of two discrete sets {0, . . . , 22} and {0, . . . , 78} for MODE = 23 and MODE = 79, respectively. The frequency hopping box must be ade- quately tested so that it produces each of the output values as desired. For a large set of discrete values, the program is tested with many different inputs that cause the program to produce many different output values. If an output variable has a domain consisting of one or more segments of numbers, then the program is tested as follows:
- Test the program with different inputs so that it produces the minimum values of the segments.
- Test the program with different inputs so that it produces the maximum values of the segments.
- Test the program with different inputs so that it produces some interior values in each segment.
- 3. Selection Criteria for Dual-Use Variables: A variable often serves as an input to a program (or function) and holds the output from the program
- (or function) at the end of the desired computation. Such a variable is called a dual-use variable. Additional test cases are designed to meet the following selection criteria for dual-use variables:
- Consider a test case such that the program produces an output value which is different from the input value of the same dual-use variable.
- The idea behind this test is to avoid coincidental correctness of the output.
- Consider a test case such that the program produces an output value which is identical to the input value of the same dual-use variable.
- 4. Selection Criteria for Multiple-Type Variables: Sometimes an input vari- able can take on values of different types. For example, a variable may take on values of type integer in one program invocation and of type string in another invocation. It may be unlikely for a programmer to define a single storage space to hold values of different types. The program will read the input value into different locations (i.e., variables) depending upon the type of value provided by the user. This scenario requires us to test that the program correctly reads an input value depending upon its type and, subsequently, correctly processes the value. Such multiple-type variables may arise in real-life systems, and programs must take necessary actions to handle them. If an input or output variable can take on values of different types, then the following criteria are used:
- For an input variable of multipletype, the program is tested with input values of all the types.
- For an output variable of multipletype, the program is tested with dif- ferent inputs so that the variable holds values of all different types.
Example: We show a part of the tax forms prepared by Canada Customs and
Revenue Agency (CCRA) in Figure 9.2. By analyzing this specification we conclude that a taxpayer (user) inputs a real number or a blank in line 2. The

<!-- p.259 -->
- 9.1 FUNCTIONAL TESTING CONCEPTS OF HOWDEN
Enter your net income from line 236 of your return
Enter your spouse or common-law partner's net income from page 1 of your return
- +
- Income for Ontario credits
Add lines 1 and 2
- =
Involuntary separation
If, on December 31, 2001, you and your spouse or common-law partner occupied separate principal residences for medical, educational, or business reasons, leave line 2 blank and enter his or her address in the area beside box 6089.
Figure 9.2
- Part of form ON479 of T1 general—2001, published by the CCRA.
value input in line 2 is a real number representing the net income of the spouse or common-law partner of the user if both of them occupied the same residence on
December 31, 2001. Otherwise, if they occupied separate principal residences for the specified reasons, then line 2 must be left blank and the address of the spouse or common-law partner must be provided in box 6089.
- Clearly, line 2 is an input to a tax filing software system which must be able to handle different types of values input in line 2 —namely real values and blank, and a blank is not the same as 0.0. This is because, if we equate a blank with 0.0, then the software system may not know when and how to interpret the information given in box 6089. Referring to line 2 input of Figure 9.2, a tax filing program must be tested as follows:
- 1. Interpret line 2 as a numeric variable taking on values from an interval and apply selection criteria such as selecting the minimum value, the maximum value, and an interior value of the defined interval.
- 2. Interpret line 2 as a string variable taking on values from a discrete set of values, where the discrete set consists of just one member, namely a blank.
- An array holds values of the same type, such as integer and real. Indi-

**Arrays** vidual elements of an array are accessed by using one or more indices. In some programming languages, such as MATLAB, an array can hold values of both integer and real types. An array has a more complex structure than an individual numeric variable. This is because of the following three distinct properties of an array.
The three properties are individually and collectively considered while testing a program.
- An array can have one or more dimensions. For example, A[i][j] is the element at row i and column j of a two-dimensional array A. Array dimen- sions are considered in testing because their values are likely to be used in controlling for and while loops. Just as we select extremal—both minimum and maximum—values and an intermediate value of a numeric variable, we need to consider arrays of different configurations, such as an array of

<!-- p.260 -->
- FUNCTIONAL TESTING minimum size, an array of maximum size, an array with a minimum value for the first dimension and a maximum value for the second dimension, and so on.
- Individual array elements are considered as distinct numeric variables. Each value of an array element can be characterized by its minimum value, maximum value, and special values, such as 0, 1, and ϵ. All these values need to appear in tests in order to observe the program behavior while processing the extremal and special values.
- A portion of an array can be collectively interpreted as a distinct substruc- ture with specific application-dependent properties. For example, in the field of numerical analysis a matrix structure is a common representation of a set of linear equations. The diagonal elements of a matrix, the lower triangular matrix, and the upper triangular matrix are substructures with significance in numerical analysis.
- Just as we consider special values of a numeric variable, such as 0, 1, and a small value ϵ, there exist special values of substructures of an array.
- For example, some well-known substructures of a two-dimensional array are individual rows and columns, diagonal elements, a lower triangular matrix, and an upper triangular matrix. These substructures are interpreted as a whole.
The selection criteria for array dimensions is based on the following three intuitive steps:
- 1. Completely specify the dimensions of an array variable. In programming languages such as C and Java, the dimensions of an array are statically defined. On the other hand, in the programming language MATLAB, there is no such concept as static definition of an array dimension. Instead, an array can be dynamically built without any predefined limit.
- 2. Construct different, special configurations of the array by considering special values of individual array dimensions and their combinations. Con- sider an array with k dimensions, where each dimension is characterized by a minimum value, a maximum value, and an intermediate value. These selections can be combined to form 3k different sets of dimensions for a k-dimensional array.
- Let us take a concrete example with a two-dimensional array, where k = 2. The two dimensions are commonly known as row and column dimensions. The minimum number of rows of an array for an application can be an arbitrary value, such as 1. Similarly, the maximum number of rows can be 20. An intermediate row number is 10. The minimum number of columns of the array can be 2, the maximum number of columns can be
- 15, and an intermediate column number can be 8. By considering the three row values and three column values, one can enumerate the 3k = 32 = 9 combinations of different array configurations. Some examples of those
- 9 different configurations of arrays are 1 × 2, 1 × 15, 20 × 2, 20 × 15, and so on.

<!-- p.261 -->
- 9.1 FUNCTIONAL TESTING CONCEPTS OF HOWDEN
- 3. Apply the selection criteria of Section 9.1.1 to individual elements of the selected array configurations.
- In general, a structure means a data type that can hold multiple

**Substructure** data elements. In the field of numerical analysis, a matrix structure is commonly used. For example, a set of n linear equations in n unknown quantities is represented by an n × (n + 1) matrix. The n rows and the first n columns of the matrix represent the coefficients of the n linear equations, whereas the (n + 1)th column represents the constants of the n equations. The n rows and the first n columns can be considered as one substructure, whereas the (n + 1)th column is another substructure. In addition, individual columns, rows, and elements of the matrix can be considered distinct substructures. In general, one can identify a variety of substructures of a given structure. Given the fact that there can be a large number of substructures of a structure, it is useful to find functionally identifiable substructures. In the above example of an n × (n + 1) matrix, the (n + 1)th column is one functionally identifiable substructure, whereas the rest of the matrix is another functionally identifiable substructure. Individual columns and individual rows are functionally identifiable substructures as well. For example, a row of identical values means that the coefficients of all the variables and the constant of an equation have identical values. Sometimes, pairs of columns can form substructures. For example, one may use a pair of columns to represent complex numbers—one column for the "real" part and another column for the "imaginary" part. It is useful to consider both the full structure and the substructures, such as rows, columns, and individual elements, in functional testing involving matrix structures. The following criteria are considered in identifying substructures:
- Dimensions of Substructures: Choose structure dimensions such that sub- structures can take on all possible dimension values. Examples of substruc- tures taking on special values are as follows:(i) the number of elements in a row is 1 and (ii) the number of elements in a row is "large."
- Values of Elements of Substructures: Choose values of elements of struc- tures such that substructures take on all possible special values. Examples of substructures taking on special values are as follows: (i) all elements of a row take on value 0, (ii) all elements take on value 1, and (iii) all elements take on value ϵ.
- Combinations

**of Individual**

**Elements**

**with**

**Array Dimensions:**
- Combine the dimension aspect with the value aspect. For example, one can select a large vector—a row or a column—of elements with identical special values, such as all 0's, all 1's, and so on.
- Some programs accept input variables whose values are

**Subroutine Arguments** the names of functions. Such programs are found in numerical analysis and statistical applications [1]. Functional testing requires that each value of such a variable be included in a test case. Consider a program P calling a function f (g, param_list), where f () accepts a list of parameters denoted by param_list and another parameter

<!-- p.262 -->
- FUNCTIONAL TESTING g of enumerated type. When f () is invoked, it invokes the function held in g. Let the values of g be represented by the set {g1, g2, g3}. We design three test cases to execute f (g1, list1), f (g2, list2), and f (g3, list3) such that, eventually, g1(), g2(), and g3() are executed.

#### Test Vector
A test vector, also called test data, is an instance of the input to a program. It is a certain configuration of the values of all the input variables. Values of individual input variables chosen in the preceding sections must be combined to obtain a test vector. If a program has n input variables var1, var2, . . . , varn which can take on k1, k2, . . ., kn special values, respectively, then there are k1 × k2 × · · · × kn possible combinations of test data.
Example: We show the number of special values of different input variables of the FSB module of Figure 9.1 in Table 9.1. Variable MODE takes on values from a discrete set of size 2 and both the values from the discrete set are considered. Variables CLOCK and MODE take on values from one interval each and three special values for each of them are considered. Therefore, one can generate
2 × 3 × 3 = 18 test vectors from Table 9.1.
- Some programs accept a large number of input variables. Tax filing software systems are examples of such programs. Consider all possible combinations of a few special values of a large number of input variables is a challenging task.
If a program has n input variables, each of which can take on k special values, then there are kn possible combinations of test vectors. We know that k is a small number, but n may be large. We have more than one million test vectors even for k = 3 and n = 20. Therefore, there is a need to identify a method for reducing the number of test vectors obtained by considering all possible combinations of all the sets of special values of input variables.
- Howden suggested that there is no need of combining values of all input variables to design a test vector if the variables are not functionally related. To reduce the number of input combinations, Howden suggested [3, 4] that we produce all possible combinations of special values of variables falling in the same functionally related subset. In this way, the total number of combinations of special values of the input variables is reduced. It is difficult to give a formal definition
TABLE 9.1
- Number of Special Values of Inputs to FBS Module of Figure 9.1
- Number of Special
Variable
- Values (k)
- Special Values
- {23, 79}
MODE
- {0x0000000, 0x000FF00, 0xFFFFFFF}
CLOCK
- {0xFFFFF0000000, 0xFFFFF00FFF00, 0xFFFFFFFFFFFF}
ADDRESS

<!-- p.263 -->
- 9.1 FUNCTIONAL TESTING CONCEPTS OF HOWDEN
- Functionally related variables x1 x1
- P x2 x2 f1 z z
- P d x3 x3 f2 x4 x4 x5 x5
- Functionally related variables
- (a)
- (b)
Figure 9.3
- Functionally related variables.
of the idea of functionally related variables, but it is easy to identify them. Let us consider the following examples:
- Variables appearing in the same assignment statement are functionally related.
- Variables appearing in the same branch predicate—the condition part of an if statement, for example—are functionally related.
Example: The program P in Figure 9.3a has five input variables such that x1, . . . , x4 take on three special values and x5 is a Boolean variable. The total number of combinations of the special values of the five input variables is
34 × 2 = 162. Let us assume that program P has an internal structure as shown in Figure 9.3b, where variables x1 and x2 are functionally related and variables x3 and x4 are functionally related. Function f1 uses the input variables x1 and x2.
Similarly, function f2 uses the input variables x3 and x4. Input variable x5 is used to decide whether the output of f1 or the output of f2 will be the output of P.
We consider 32 = 9 different combination of x1 and x2 as input to f1, 9 different combinations of x3 and x4 as input to f2, and two different values of x5 to the decision box d in P. We need 36 [(9 + 9) × 2] combinations of the five input variables x1, . . . , x5, which is much smaller than 162.

#### Testing a Function in Context
Let us consider a program P and a function f in P as shown in Figure 9.4. The variable x is an input to P and input to f as well. Suppose that x can take on values in the range [−∞, +∞] and that f is called only when the predicate x ≥20

<!-- p.264 -->
- FUNCTIONAL TESTING x
- P x f x > 20
- Figure 9.4
- Function in context.
holds. If we are unaware of the predicate x ≥20, then we are likely to select the following set of test data to test P:
- x = +k, x = −k, x = 0.
Here, k is a number with a large magnitude.
- The reader may note that the function f will be invoked just once for x = +k, assuming that k ≥20, and it will not be invoked when P is run with the other two test data because of the conditional execution of f . Testing function f in isolation will require us to generate the same test data as above. It may be noted that the latter two data points are invalid data because they fall outside the range of x for f in P. The valid range of x for f is [20, +∞], and functional testing in context requires us to select the following values of x:
- x = k where k ≫20 x = y where 20 < y ≪k x = 20 where the symbols ≪and ≫are read as "much larger" and "much smaller,"
respectively.

#### COMPLEXITY OF APPLYING FUNCTIONAL

#### TESTING
In order to have an idea of the difficulty in applying the concept of functional testing, let us summarize the main points in functional testing in the following:
- Identify the input and the output variables of the program and their data domains.
- Compute the expected outcomes as illustrated in Figure 9.5a for selected input values.
- Determine the input values that will cause the program to produce selected outputs as illustrated in Figure 9.5b.

<!-- p.265 -->
- 9.2 COMPLEXITY OF APPLYING FUNCTIONAL TESTING
Input domains
- Output domains
- P
- (a)
Input domains
- Output domains
- P
- (b)
Figure 9.5
- (a) Obtaining output values from an input vector and (b) obtaining an input vector from an output value in functional testing.
Generating test data by analyzing the input domains has the following two characteristics.
- The number of test cases obtained from an analysis of the input domains is likely to be too many because of the need to design test vectors representing different combinations of special values of the input variables.
- Generation of the expected output for a certain test vector is relatively simple. This is because a test designer computes an expected output from an understanding and analysis of the specification of the system.
On the other hand, generating test data by analyzing the output domains has the following characteristics:
- The number of test cases obtained from an analysis of the output domains is likely to be fewer compared to the same number of input variables because there is no need to consider different combinations of special values of the output variables.
- Generating an input vector required to produce a chosen output value will require us to analyze the specification in the reverse direction, as illustrated in Figure 9.5b. Such reverse analysis will be a more challenging task than

<!-- p.266 -->
- FUNCTIONAL TESTING computing an expected value in the forward direction, as illustrated in
- Figure 9.5a.
- So far in this section we have discussed the ways to apply the idea of functional testing to an entire program. However, the underlying concept, that is, analyzing the input and output domains of a program, can as well be applied to individual modules, functions, or even lines of code. This is because every computing element can be described in terms of its input and output domains, and hence the idea of functional testing can be applied to such a computing element.
- Referring to Figure 9.6, program P is decomposed into three modules M1,
M2, and M3. In addition, M1 is composed of functions f1 and f5, M2 is composed of functions f2 and f3, and M3 is composed of functions f4 and f6. We can apply the idea of functional testing to the entire program P, individual modules M1, M2, and M3, and individual functions f1, . . . , f6 by considering their respective input and output domains as listed in Table 9.2.
x1
- P
- M1 y1 f1 x2
- f5 y5 x3
- f2 x4
- z f6 y4 y2 y3 y6 f4 f3
- M3
- Figure 9.6
- Functional testing
- M2 in general.
TABLE 9.2
- Input and Output Domains of Functions of P in Figure 9.6
Entity Name
- Input Variables
- Output Variables
- {x1, x2, x3, x4}
- {z}
P
- {x1, x2}
- {y5}
M1
- {x3, x4}
- {y4}
M2
- {y4, y5}
- {z}
M3
- {x1, x2}
- {y1} f1
- {x3, x4, y3}
- {y2, y4} f2
- {y2}
- {y3} f3
- {y4}
- {y6} f4
- {y1}
- {y5} f5
- {y5, y6}
- {z} f6

<!-- p.267 -->
- 9.3 PAIRWISE TESTING
- Conceptually, one can apply functional testing at any level of abstraction, from a single line of code at the lowest level to the entire program at the highest level. As we consider individual modules, functions, and lines of code, the task of accurately identifying the input and output domains of the computing element under test becomes more difficult.
- The methodology for developing functional test cases is an analytical process that decomposes specification of a program into different classes of behaviors. The functional test cases are designed for each class separately by identifying the input and output domains of the class. Identification of input and output domains help in classifying the specification into different classes. However, often, in practice, the total number of input and output combinations can be very large. Several well-known techniques are available to tackle this issue, which we discuss in the following sections.

#### PAIRWISE TESTING
Pairwise testing is a special case of all-combination testing of a system with n input variables. Let us consider n input variables denoted by {v1, v2, . . . , vi, . . . , vn}.
For simplicity, assume that for each variable vi, 1 ≤i ≤n, we choose k values of interest. An all-combination testing means considering all the kn different test vectors. On the other hand, pairwise testing means that each possible combination of values for every pair of input variables is covered by at least one test case. Pairwise testing requires a subset of test cases (vectors) covering all pairwise combinations of values instead of all possible combinations of values of a set of variables.
- Pairwise testing is also referred to as all-pair/two-way testing. One can also generate three- four-way or 4-way tests to cover all combinations of values of three or four variables. As all combinations of values of more and more variables (e.g., 2, 3, 4, . . .) are considered, the size of the test suite grows rapidly. Empirical results [5] for medical devices and distributed database systems show that two-way testing would detect more that 90% of the defects, whereas, four-way testing would detect 100% of the defects. Pairwise testing would detect approximately 70% of the defects, whereas six-way testing would detect 100% of defects for browser and server applications.
- Consider the system S in Figure 9.7, which has three input variables X, Y, and Z. Let the notation D(w) denote the set of values for an arbitrary variable w. For the three given variables X, Y, and Z, their value sets are as follows:
D(X) = {True, False}, D(Y) = {0, 5}, and D(Z) = {Q, R}. The total number of x
- y z
- System S
- Figure 9.7
- System S with three input variables.

<!-- p.268 -->
- FUNCTIONAL TESTING
TABLE 9.3
- Pairwise Test Cases for System S
Test Case ID
- Input X
- Input Y
- Input Z
TC1
- True
- Q
TC2
- True
- R
TC3
- False
- Q
TC4
- False
- R all-combination test cases is 2 × 2 × 2 = 8. However, a subset of four test cases, as shown in Table 9.3, covers all pairwise combinations. Different test generation strategies for pairwise testing have been reported in the literature [6]. In this section, two popular techniques, namely, orthogonal array (OA) [7] and in parameter order (IPO) [8], are discussed.

#### Orthogonal Array
Orthogonal arrays were originally studied as a kind of numerical curiosity by monks [9]. It was further studied by C. R. Rao, a statistician, in the late 1940s,
[10]. Genichi Taguchi first used the idea of orthogonal arrays in his experimental design of total quality management (TQM) [11]. The method, known as the
Taguchi method, has been used in experimental design in the manufacturing field and provides an efficient and systematic way to optimize designs for performance, quality, and cost. It has been used successfully in Japan and the United States in designing reliable, high-quality products at low cost in the automobile and consumer electronics industries. Mandl was the first to use the concept of orthogonal array in designing test cases for pairwise testing of compilers [12].
- Let us consider the two-dimensional array of integers shown in Table 9.4.
The array has an interesting property: Choose any two columns at random and find all pairs (1,1), (1,2), (2,1), and (2,2); however, not all the combinations of 1's and
2's appear in the table. For example, (2,2,2) is a valid combination, but it is not in the table. Only four of the eight combinations can be found in the table. This is an example of L4(23) orthogonal array. The 4 indicates that the array has four rows, also known as runs. The 23 part indicates that the array has three columns, known
- L4(23) Orthogonal Array
TABLE 9.4
- Factors
Runs

<!-- p.269 -->
- 9.3 PAIRWISE TESTING
TABLE 9.5
- Commonly Used Orthogonal Arrays
- Maximum Number of
- Maximum
- Columns at These Levels
Orthogonal
- Number of
- Number of
Array
- Runs
- Factors
L4
L8
L9
L12
L16
L′
L18
L25
L27
L32
L′
L36
L′
L50
L54
L64
L′
L81 as factors, and each cell in the array contains two different values, known as levels.
Levels mean the maximum number of values that a single factor can take on. The maximum number of columns at levels 1 and 2 are 0 and 3, respectively. Orthogonal arrays are generally denoted by the pattern LRuns (LevelsFactors). Commonly used orthogonal arrays are given in Table 9.5.
- Let us consider our previous example of the system S, where S has three input variables X, Y, and Z. For the three given variables X, Y, and Z, their value sets are as follows: D(X) = {True, False}, D(Y) = {0, 5}, and D(Z) = {Q, R}.
Let us map the variables to the factors and values to the levels onto the L4(23)
orthogonal array (Table 9.4) with the resultant in Table 9.3. In the first column, let 1 = True, 2 = False. In the second column, let 1 = 0, 2 = 5. In the third column, let 1 = Q, 2 = R. Note that not all combinations of all variables have been selected; instead combinations of all pairs of input variables have been covered with four test cases. It is clear from the above example that orthogonal arrays provide a technique for selecting a subset of test cases with the following properties:
- The technique guarantees testing the pairwise combinations of all the selected variables.
- The technique generates fewer test cases than the all-combination approach.

<!-- p.270 -->
- FUNCTIONAL TESTING
- The technique generates a test suite that has an even distribution of all pairwise combinations.
- The technique can be automated.
In the following, the steps of a technique to generate orthogonal arrays are presented. The steps are further explained by means of a detailed example.

**Step 1:**
- Identify the maximum number of independent input variables with which a system will be tested. This will map to the factors of the array—each input variable maps to a different factor.

**Step 2:**
- Identify the maximum number of values that each independent variable will take. This will map to the levels of the array.

**Step 3:**
- Find a suitable orthogonal array with the smallest number of runs
- LRuns(XY ), where X is the number of levels and Y is the number of factors [7, 13]. A suitable array is one that has at least as many factors as needed from step 1 and has at least as many levels for each of those factors as identified in step 2.

**Step 4:**
- Map the variables to the factors and values of each variable to the levels on the array.

**Step 5:**
- Check for any "left-over" levels in the array that have not been mapped.
- Choose arbitrary valid values for those left-over levels.

**Step 6:**
- Transcribe the runs into test cases.
Web Example.
- Consider a website that is viewed on a number of browsers with various plug-ins and operating systems (OSs) and through different connections as shown in Table 9.6. The table shows the variables and their values that are used as elements of the orthogonal array. We need to test the system with different combinations of the input values.
- Following the steps laid out previously, let us design an orthogonal array to create a set of test cases for pairwise testing:

**Step 1:**
- There are four independent variables, namely, Browser, Plug-in, OS, and
- Connection.

**Step 2:**
- Each variable can take at most three values.
TABLE 9.6
- Various Values That Need to Be Tested in Combinations
Variables
- Values
Browser
- Netscape, Internet Explorer (IE), Mozilla
Plug-in
- Realplayer, Mediaplayer
OS
- Windows, Linux, Macintosh
Connection
- LAN, PPP, ISDN
Note: LAN, local-area network; PPP, Point-to-Point Protocal; ISDN, Integrated Services
Digital Network.

<!-- p.271 -->
- 9.3 PAIRWISE TESTING
- L9(34) Orthogonal Array
TABLE 9.7
- Factors
Runs
- An orthogonal array L9(34) as shown in Table 9.7 is good enough for

**Step 3:**
- the purpose. The array has nine rows, three levels for the values, and four factors for the variables.

**Step 4:**
- Map the variables to the factors and values to the levels of the array: the factor 1 to Browser, the factor 2 to Plug-in, the factor 3 to OS, and the factor 4 to Connection. Let 1 = Netscape, 2 = IE, and 3 = Mozilla in the Browser column. In the Plug-in column, let 1 = Realplayer and
- 3 = Mediaplayer. Let 1 = Windows, 2 = Linux, and 3 = Macintosh in the OS column. Let 1 = LAN, 2 = PPP, and 3 = ISDN in the Connection column. The mapping of the variables and the values onto the orthogonal array is given in Table 9.8.

**Step 5:**
- There are left-over levels in the array that are not being mapped. The factor 2 has three levels specified in the original array, but there are only two possible values for this variable. This has caused a level (2) to be left
- L9(34) Orthogonal Array after Mapping Factors
TABLE 9.8
Test Case ID
- Browser
- Plug-in
- OS
- Connection
TC1
- Netscape
- Realplayer
- Windows
- LAN
TC2
- Netscape
- Linux
- PPP
TC3
- Netscape
- Mediaplayer
- Macintosh
- ISDN
TC4
- IE
- Realplayer
- Linux
- ISDN
TC5
- IE
- Macintosh
- LAN
TC6
- IE
- Mediaplayer
- Windows
- PPP
TC7
- Mozilla
- Realplayer
- Macintosh
- PPP
TC8
- Mozilla
- Windows
- ISDN
TC9
- Mozilla
- Mediaplayer
- Linux
- LAN

<!-- p.272 -->
- FUNCTIONAL TESTING
TABLE 9.9
- Generated Test Cases after Mapping Left-Over Levels
Test Case ID
- Browser
- Plug-in
- OS
- Connection
TC1
- Netscape
- Realplayer
- Windows
- LAN
TC2
- Netscape
- Realplayer
- Linux
- PPP
TC3
- Netscape
- Mediaplayer
- Macintosh
- ISDN
TC4
- IE
- Realplayer
- Linux
- ISDN
TC5
- IE
- Mediaplayer
- Macintosh
- LAN
TC6
- IE
- Mediaplayer
- Windows
- PPP
TC7
- Mozilla
- Realplayer
- Macintosh
- PPP
TC8
- Mozilla
- Realplayer
- Windows
- ISDN
TC9
- Mozilla
- Mediaplayer
- Linux
- LAN over for variable Plug-in after mapping the factors. One must provide a value in the cell. The choice of this value can be arbitrary, but to have a coverage, start at the top of the Plug-in column and cycle through the possible values when filling in the left-over levels. Table 9.9 shows the mapping after filling in the remaining levels using the cycling technique mentioned.

**Step 6:**
- We generate nine test cases taking the test case values from each run.
- Now let us examine the result:
- Each Browser is tested with every Plug-in, with every OS, and with every Connection.
- Each Plug-in is tested with every Browser, with every OS, and with every Connection.
- Each OS is tested with every Browser, with every Plug-in, and with every Connection.
- Each Connection is tested with every Browser, with every Plug-in, and with every OS.

#### In Parameter Order
Tai and Lei [8] have given an algorithm called in parameter order (IPO) to generate a test suite for pairwise coverage of input variables. The algorithm generates a test suite that satisfies pairwise coverage for the values of the first two parameters.
Then the test suite is extended by the algorithm to satisfy pairwise coverage for the values of the third parameters and continues to do so for the values of each additional parameter until all parameters are included in the test suite.
- The algorithm runs in three phases, namely, initialization, horizontal growth, and vertical growth, in that order. In the initialization phase, test cases are generated to cover two input variables. In the horizontal growth phase, the existing test cases are extended with the values of the other input variables. In the vertical growth phase, additional test cases are created such that the test suite satisfies pairwise

<!-- p.273 -->
- 9.3 PAIRWISE TESTING coverage for the values of the new variables. In order to use the IPO test generation techniques, one can follow the steps described below. Assume that there are n number of variables denoted by {pi|1 ≤i ≤n} and a dash denotes an unspecified value of a variable.

**Algorithm:**
- In Parameter Order
- Input: Parameter pi and its domain D(pi) = {v1, v2, . . . , vq}, where i =
- 1, . . . , n.
- Output: A test suite T satisfying pairwise coverage.

**Initialization Phase:**

**Step 1:**
- For the first two parameters p1 and p2, generate the test suite
- T := {(v1, v2)|v1 and v2 are values of p1 and p2, respectively}
- If i = 2, stop. Otherwise, for i = 3, 4, . . . , n repeat steps 3 and 4.

**Step 2:**

**Horizontal Growth Phase:**
- Let D(pi) = {v1, v2, . . . , vq}. Create a set

**Step 3:**
- πi := {pairs between values of pi and all values of p1, p2, . . . , pi−1}
- If |T| ≤q, then
- { for 1 ≤j ≤|T|, extend the jth test in T by adding values vj and remove from π i pairs covered by the extended test} else
- { for 1 ≤j ≤q, extend the jth test in T by adding value vj and remove from π i pairs covered by the extended test;
for q < j ≤|T|, extend the jth test in T by adding one value of pi such that the resulting test covers the most numbers of pairs in π i, and remove from
π i pairs covered by the extended test };

**Vertical Growth Phase:**
- Let T ′ := (empty set) and |πi|> 0;

**Step 4:**
- for each pair in π i (let the pairs contain value w of pk, 1 ≤k < i, and values u of pi)
- { if (T′ contains a test with — as the value of pk and u as the value of pi)

<!-- p.274 -->
- FUNCTIONAL TESTING modify this test by replacing the — with w;
else add a new test to T′ that has w as the value of pk, u as the value of pi, and — as the value of every other parameter;
- };
- T := T ∪T′;
- The test cases may contain — values after the generation of test suite T . If pi is the last parameter, each — value pk, 1 ≤k ≤i, is replaced with any value of pk. Otherwise, these — values are replaced with parameter values in the horizontal growth phase for pi+1 as follows: Assuming that value v of pi+1 is chosen for the horizontal growth of a test that contains — as the value for pk, 1 ≤k ≤i. If there are uncovered pairs involving v and some values of pk, the — for pk is replaced with one of these values of pk. Otherwise, the — for pk is replaced with any value of pk.
Example: Consider the system S in Figure 9.7 which has three input parameters
X, Y, and Z. Assume that a set D, a set of input test data values, has been selected for each input variable such that D(X) = {True, False}, D(Y) = {0, 5}, and D(Z) = {P, Q, R}. The total number of possible test cases is 2 × 2 × 3 = 12, but the IPO algorithm generates six test cases. Let us apply step 1 of the algorithm.

**Step 1:**
- Generate a test suite consisting of four test cases with pairwise coverage for the first two parameters X and Y:
- ⎡
- ⎤
- (True,
- 0)
- ⎢⎢⎣
- ⎥⎥⎦
- (True,
- 5)
- T =
- (False,
- 0)
- (False,
- 5) i = 3 > 2; therefore, steps 2 and 3 must be executed.

**Step 2:**
- Now D(Z) = {P, Q, R}. Create a set π3 := { pairs between values of Z

**Step 3:**
- and values of X, Y}, which is
- ⎡
- ⎤
- (True, P ),
- (True, Q),
- (True, R)
- ⎢⎢⎣
- ⎥⎥⎦
- (False, P ),
- (False, Q),
- (False, R) π3 =
- (0, P ),
- (0, Q),
- (0, R)
- (5, P ),
- (5, Q),
- (5, R)
- Since Z has three values, we have q = 3 and |T | = 4 > q = 3. We extended (True, 0), (True, 5), and (False, 0) by adding P, Q, and R, respectively. Next, we remove the pairs (True, P ), (True, Q), (False, R),
- (0, P ), (5, Q), and (0, R) from the set π3 because these pairs are covered

<!-- p.275 -->
- 9.3 PAIRWISE TESTING by the partially extended test suite. The extended test suite T and π3 become
- ⎡
- ⎤
- (True,
- 0,
- P )
- ⎢⎢⎣
- ⎥⎥⎦
- (True,
- 5,
- Q)
- T =
- (False,
- 0,
- R)
- (False,
- 5, )
- ⎡
- ⎤
- (True, R)
- ⎢⎢⎣
- ⎥⎥⎦
- (False, P ),
- (False, Q) π3 =
- (0, Q)
- (5, P ),
- (5, R)
- Now we need to select one of P , Q, and R for (False, 5). If we add P to (False, 5), the extended test (False, 5, P ) covers two missing pairs
- (False, P ) and (5, P ). If we add Q to (False, 5), the extended test
- (False, 5, Q) covers only one missing pair (False, Q). If we add R to (False, 5), the extended test (False, 5, R) covers only one missing pair (5, R). Therefore, the algorithm will choose (False, 5, P ) as the fourth test case. Remove the pairs (False, P ) and (5, P ) from the set π3 because these pairs are covered by the partial extended test suite. Now the extended test suite T and π3 become
- ⎡
- ⎤
- ⎡
- ⎤
- (True,
- 0,
- (True, R)
- P )
- ⎢⎢⎣
- ⎥⎥⎦
- ⎢⎢⎣
- ⎥⎥⎦
- (True,
- 5,
- (False, Q)
- Q)
- T = π3 =
- (False,
- 0,
- (0, Q)
- R)
- (False,
- 5,
- (5, R)
- P )
- So far the tests in T have not yet covered the four tests in π3, namely, (True, R), (False, Q), (0, Q), and (5, R).
- The algorithm will generate a set T ′ = {(True, —, R), (False, —, Q)}

**Step 4:**
- from the first two pairs of π3, that is, (True, R) and (False, Q). The algorithm changes the test case (False, —, Q) to (False, 0, Q) without adding a new test case to cover the next pair (0, Q). The algorithm modifies the test case (True, —, R) to (True, 5, R) without adding any new test case to be able to cover the pair (5, R). The union T ∪T ′ generates the six pairwise test cases as follows:
- ⎡
- ⎤
- (True,
- 0,
- P )
- ⎢⎢⎢⎢⎢⎢⎣
- ⎥⎥⎥⎥⎥⎥⎦
- (True,
- 5,
- Q)
- (False,
- 0,
- R)
- T =
- (False,
- 5,
- P )
- (False,
- 0,
- Q)
- (True,
- 5,
- R)

<!-- p.276 -->
- FUNCTIONAL TESTING

#### EQUIVALENCE CLASS PARTITIONING
An input domain may be too large for all its elements to be used as test input (Figure 9.8a). However, the input domain can be partitioned into a finite number of subdomains for selecting test inputs. Each subdomain is known as an equivalence class (EC), and it serves as a source of at least one test input (Figure 9.8b). The objective of equivalence partitioning is to divide the input domain of the system under test into classes, or groups, of inputs. All the inputs in the same class have a similar effect on the system under test [14, 15]. An EC is a set of inputs that the system treats identically when the system is tested. It represents certain conditions, or predicates, on the input domain. An input condition on the input domain is a predicate over the values of the input domain. A valid input to a system is an element of the input domain that is expected to return a nonerror value. An invalid input is an input that is expected to return an error value. Input conditions are used to partition the input domain into ECs for the purpose of selecting inputs.
- Equivalence classes can be derived from an

**Guidelines for EC Partitioning** input domain by a heuristic technique. One can approximate the ECs by identifying classes for which different program behaviors are specified. Identification of ECs becomes easier with experience. Myers suggests the following guidelines to identify
ECs [16].
- 1. An input condition specifies a range [a, b]: Identify one EC for a ≤X ≤b and two other classes for X < a and X > b to test the system with invalid inputs.
- 2. An input condition specifies a set of values: Create one EC for each ele- ment of the set and one EC for an invalid member. For example, if the input is selected from a set of N items, then N + 1 ECs are created:
- (i) one EC for each element of the set {M1}, {M2}, . . . , {MN} and (ii) one
- EC for elements outside the set {M1, M2, . . . , MN}.
- 3. Input condition specifies for each individual value: If the system handles each valid input differently, then create one EC for each valid input. For
- (b) Input domain partitioned (a) Input domain
- into four subdomains
Figure 9.8
- (a) Too many test inputs; (b) one input selected from each subdomain.

<!-- p.277 -->
- 9.4 EQUIVALENCE CLASS PARTITIONING example, if the input is from a menu, then create one EC for each menu item.
- 4. An input condition specifies the number of valid values (say N): Create one
- EC for the correct number of inputs and two ECs for invalid inputs—one for zero values and one for more than N values. For example, if a program can accept 100 natural numbers for sorting, then three ECs are created:
- (i) one for 100 valid input of natural numbers, (ii) one for no input value, and (iii) one for more than 100 natural numbers.
- 5. An input condition specifies a "must-be" value: Create one EC for a must-be value and one EC for something that is not a must-be value.
- For example, if the first character of a password must be a numeric char- acter, then we are required to generate two ECs: (i) one for valid values,
- {pswd | the first character of pswd has a numeric value}, and (ii) one for invalid values, {pswd | the first character of pswd is not numeric}.
- 6. Splitting of EC: If elements in a partitioned EC are handled differently by the system, then split the EC into smaller ECs.
- Having identified the ECs of an input

**Identification of Test Cases from ECs** domain of a program, test cases for each EC can be identified by the following:

**Step 1:**
- Assign a unique number to each EC.

**Step 2:**
- For each EC with valid input that has not been covered by test cases yet, write a new test case covering as many uncovered ECs as possible.

**Step 3:**
- For each EC with invalid input that has not been covered by test cases, write a new test case that covers one and only one of the uncovered ECs.
In summary, the advantages of EC partitioning are as follows:
- A small number of test cases are needed to adequately cover a large input domain.
- One gets a better idea about the input domain being covered with the selected test cases.
- The probability of uncovering defects with the selected test cases based on
- EC partitioning is higher than that with a randomly chosen test suite of the same size.
- The EC partitioning approach is not restricted to input conditions alone; the technique may also be used for output domains.
Example: Adjusted Gross Income.
- Consider a software system that computes income tax based on adjusted gross income (AGI) according to the following rules:
- If AGI is between $1 and $29,500, the tax due is 22% of AGI.
- If AGI is between $29,501 and $58,500, the tax due is 27% of AGI.
- If AGI is between $58,501 and $100 billion, the tax due is 36% of AGI.

<!-- p.278 -->
- FUNCTIONAL TESTING
TABLE 9.10
- Generated Test Cases to Cover Each Equivalence Class
Test Case
- Equivalence Class
Number
- Test Value
- Expected Result
- Being Tested
- EC1
TC1
- $22,000
- $4,840
- EC3
TC2
- $46,000
- $12,420
- EC4
TC3
- $68,000
- $24,480
- EC2
TC4
- $-20,000
- Rejected with an error message
- EC5
TC5
- $150 billion
- Rejected with an error message
In this case, the input domain is from $1 to $100 billion. There are three input conditions in the example:
- 1. $1 ≤AGI ≤$29,500.
- 2. $29,501 ≤AGI ≤$58,500.
- 3. $58,501 ≤AGI ≤$100 billion.
First we consider condition 1, namely, $1 ≤AGI ≤$29,500, to derive two ECs:
- EC1: $1 ≤AGI ≤$29,500; valid input.
- EC2: AGI < 1; invalid input.
Then, we consider condition 2, namely, $29,501 ≤AGI ≤$58,500, to derive one
EC:
- EC3: $29,501 ≤AGI ≤$58,500; valid input.
Finally, we consider condition 3, namely, $58,501 ≤AGI ≤$100 billion, to derive two ECs:
- EC4: $58,501 ≤AGI ≤$100 billion; valid input.
- EC5: AGI > $100 billion; invalid input.
Note that each condition was considered separately in the derivation of ECs. Conditions are not combined to select ECs. Five test cases are generated to cover the five ECs, as shown in Table 9.10.
- In the EC partition technique, a single test input is arbitrarily selected to cover a specific EC. We need to generate specific test input by considering the extremes, either inside or outside of the defined EC partitions. This leads us to the next technique, known as boundary value analysis, which focuses on the boundary of the ECs to identify test inputs.

#### BOUNDARY VALUE ANALYSIS
The central idea in boundary value analysis (BVA) is to select test data near the boundary of a data domain so that data both within and outside an EC are selected.

<!-- p.279 -->
- 9.5 BOUNDARY VALUE ANALYSIS
It produces test inputs near the boundaries to find failures caused by incorrect implementation of the boundaries. Boundary conditions are predicates that apply directly on and around the boundaries of input ECs and output ECs. In practice, designers and programmers tend to overlook boundary conditions. Consequently, defects tend to be concentrated near the boundaries between ECs. Therefore, test data are selected on or near a boundary. In that sense, the BVA technique is an extension and refinement of the EC partitioning technique [17]. In the BVA technique, the boundary conditions for each EC are analyzed in order to generate test cases.
- As in the case of EC partitioning, the ability to develop

**Guidelines for BVA** high-quality effective test cases using BVA requires experience. The guidelines discussed below are applicable to both input conditions and output conditions. The conditions are useful in identifying high-quality test cases. By high-quality test cases we mean test cases that can reveal defects in a program.
- 1. The EC specifies a range: If an EC specifies a range of values, then construct test cases by considering the boundary points of the range and points just beyond the boundaries of the range. For example, let an EC specify the range of −10.0 ≤X ≤10.0. This would result in test data
- {−9.9 −10.0, −10.1} and {9.9, 10.0, 10.1}.
- 2. The EC specifies a number of values: If an EC specifies a number of values, then construct test cases for the minimum and the maximum value of the number. In addition, select a value smaller than the minimum and a value larger than the maximum value. For example, let the EC specification of a student dormitory specify that a housing unit can be shared by one to four students; test cases that include 1, 4, 0, and 5 students would be developed.
- 3. The EC specifies an ordered set: If the EC specifies an ordered set, such as a linear list, table, or sequential file, then focus attention on the first and last elements of the set.
Example: Let us consider the five ECs identified in our previous example to compute income tax based on AGI. The BVA technique results in test as follows for each EC. The redundant data points may be eliminated.
- EC1: $1 ≤AGI ≤$29,500; This would result in values of $1, $0, $–1,
- $1.50 and $29,499.50, $29,500, $29,500.50.
- EC2: AGI < 1; This would result in values of $1, $0, $–1, $–100 billion.
- EC3: $29,501 ≤AGI ≤$58,500; This would result in values of $29,500,
- $29,500.50, $29,501, $58,499, $58,500, $58,500.50, $58,501.
- EC4: $58,501 ≤AGI ≤$100 billion; This would result in values of $58,500,
- $58,500.50, $58,501, $100 billion, $101 billion.

<!-- p.280 -->
- FUNCTIONAL TESTING
- EC5: AGI > $100 billion; This would result in $100 billion, $101 billion,
- $10000 billion.
Remark.
- Should we test for an AGI value of $29,500.50 (i.e., between the partitions), and if so, what should be the result? Since we have not been told whether the decimal values are actually possible, the best decision to make is to test for this value and report the result.

#### DECISION TABLES
A major limitation of the EC-based testing is that it only considers each input separately. The technique does not consider combining conditions. Different combinations of equivalent classes can be tried by using a new technique based on the decision table to handle multiple inputs. Decision tables have been used for many years as a useful tool to model software requirements and design decisions. It is a simple, yet powerful notation to describe complex systems from library information management systems to embedded real-time systems [18].
- The general structure of a decision table is shown in Table 9.11. It comprises a set of conditions (or causes) and a set of effects (or results) arranged in the form of a column on the left of the table. In the second column, next to each condition, we have its possible values: yes (Y), no (N), and don't care (dash). To the right of the values column, we have a set of rules. For each combination of the three conditions {C1, C2, C3}, there exists a rule from the set {R1, R2, · · · , R8}. Each rule comprises a yes, no, or don't care response and contains an associated list of effects {E1, E2, E3}. Then, for each relevant effect, an effect sequence number specifies the order in which the effect should be carried out if the associated set of conditions are satisfied. For example, if C1 and C2 are true but C3 is not true, then E3 should be followed by E1. The checksum is used for verification of the combinations the decision table represents.
TABLE 9.11
- Decision Table Comprising Set of Conditions and Effects
- Rules or Combinations
Conditions
- Values
- R1
- R2
- R3
- R4
- R5
- R6
- R7
- R8
- Y, N,—
- Y
- Y
- Y
- Y
- N
- N
- N
- N
C1
- Y, N,—
- Y
- Y
- N
- N
- Y
- Y
- N
- N
C2
- Y, N,—
- Y
- N
- Y
- N
- Y
- N
- Y
- N
C3
Effects
E 1
E2
E3
Checksum

<!-- p.281 -->
- 9.6 DECISION TABLES
- Test data are selected so that each rule in a table is exercised and the actual results are verified with the expected results. In other words, each rule of a decision table represents a test case. The steps in developing test cases using the decision table technique are as follows:

**Step 1:**
- The test designer needs to identify the conditions and the effects for each specification unit. A condition is a distinct input condition or an EC of input conditions. An effect is an output condition. Determine the logical relationship between the conditions and the effects.

**Step 2:**
- List all the conditions and effects in the form of a decision table. Write down the values the condition can take.

**Step 3:**
- Calculate the number of possible combinations. It is equal to the number of different values raised to the power of the number of conditions.

**Step 4:**
- Fill the columns with all possible combinations—each column corre- sponds to one combination of values. For each row (condition) do the following:
- 1. Determine the repeating factor (RF): divide the remaining number of combinations by the number of possible values for that condition.
- 2. Write RF times the first value, then RF times the next, and so forth until the row is full.

**Step 5:**
- Reduce combinations (rules). Find indifferent combinations—place a dash and join column where columns are identical. While doing this, ensure that effects are the same.

**Step 6:**
- Check covered combinations (rules). For each column calculate the com- binations it represents. A dash represents as many combinations as the condition has. Multiply for each dash down the column. Add up total and compare with step 3. It should be the same.

**Step 7:**
- Add effects to the column of the decision table. Read column by column and determine the effects. If more than one effect can occur in a sin- gle combination, then assign a sequence number to the effects, thereby specifying the order in which the effects should be performed. Check the consistency of the decision table.

**Step 8:**
- The columns in the decision table are transformed into test cases.
Decision table–based testing is effective under certain conditions as follows:
- The requirements are easily mapped to a decision table.
- The resulting decision table should not be too large. One can break down a large decision table into multiple smaller tables.
- Each column in a decision table is independent of the other columns.
Example: Let us consider the following description of a payment procedure.
Consultants working for more than 40 hours per week are paid at their hourly rate for the first 40 hours and at two times their hourly rate for subsequent hours.
Consultants working for less than 40 hours per week are paid for the hours worked

<!-- p.282 -->
- FUNCTIONAL TESTING at their hourly rates and an absence report is produced. Permanent workers working for less than 40 hours a week are paid their salary and an absence report is produced. Permanent workers working for more than 40 hours a week are paid their salary. We need to describe the above payment procedure using a decision table and generate test cases from the table.

**Step 1:**
- From the above description, the conditions and effects are identified as follows:
- C1: Permanent workers
- C2: Worked < 40 hours
- C3: Worked exactly 40 hours
- C4: Worked > 40 hours
- E1: Pay salary
- E2: Produce an absence report
- E3: Pay hourly rate
- E4: Pay 2 × hourly rate

**Step 2:**
- The decision table with all the conditions and the effects are shown in
- Table 9.12.
- The total number of combinations is 24 = 16.

**Step 3:**
- The RFs for row 1, row 2, row 3, and row 4 are 16
- 2 = 8, 8
- 2 = 4, 4
- 2 = 2,

**Step 4:**
- and 2
- 2 = 1, respectively. Therefore, the first row is filled with eight Y followed by eight N. The second row is filled with four Y, followed by four N, and so on.

**Step 5:**
- If condition C1: Permanent workers is yes and condition C2: Worked
- < 40 hours is yes, then conditions C3: Worked exactly 40 hours and C4: worked > 40 hours do not matter. Therefore, rules 1, 2, 3, and 4 can be reduced to a single rule without impacting the effects.
TABLE 9.12
- Pay Calculation Decision Table with Values for Each Rule
- Rules or Combinations
Conditions
- Values
- Y, N
- Y
- Y
- Y
- Y
- Y
- Y
- Y
- Y
- N
- N
- N
- N
- N
- N
- N
- N
C1
- Y, N
- Y
- Y
- Y
- Y
- N
- N
- N
- N
- Y
- Y
- Y
- Y
- N
- N
- N
- N
C2
- Y, N
- Y
- Y
- N
- N
- Y
- Y
- N
- N
- Y
- Y
- N
- N
- Y
- Y
- N
- N
C3
- Y, N
- Y
- N
- Y
- N
- Y
- N
- Y
- N
- Y
- N
- Y
- N
- Y
- N
- Y
- N
C4
Effects
E1
E2
E4
E4

<!-- p.283 -->
- 9.6 DECISION TABLES
- If condition C1: Permanent workers is yes and condition C2:
- Worked < 40 hours is no, then conditions C3: Worked exactly 40 hours and C4: worked > 40 hours do not matter. Therefore, rules 5, 6, 7, and 8 can be reduced to a single rule—permanent workers get paid regardless.
- If condition C1: Permanent workers is no and condition C2: Worked
- < 40 hours is yes, then conditions C3: Worked exactly 40 hours and C4: worked > 40 hours are immaterial. Therefore, rules 9, 10, 11, and 12 can be reduced to a single rule without impacting the effects.
- If conditions C1: Permanent workers and C2: Worked < 40 hours are no but condition C3: Worked exactly 40 hours is yes, then rules 13 and 14 can be reduced to a single rule.
- Rules 15 and 16 stand as they are. In summary, 16 rules can be reduced to a total of 6 rules, which are shown in Table 9.13.

**Step 6:**
- The checksum for columns 1, 2, 3, 4, 5, and 6 are 4, 4, 4, 2, 1, and 1, respectively, as shown in Table 9.14. The total checksum is 16, which is the same as calculated in step 3.

**Step 7:**
- In this step, the effects are included for each column (rule). For the first column, if the conditions C1: Permanent workers and C2: Worked < 40 hours are satisfied, then the employee must be paid and an absence report must be generated; therefore, E1: Pay salary and E2: Produce an absence report are marked as 1 and 2 in the decision table, respectively—the 1 and 2 indicating the order in which the effects are expected. The final decision table with effects are shown in Table 9.14. Note that for column
- 6 no effects are marked.

**Step 8:**
- A test case purpose can be generated from column 1 which can be described as follows: If an employee is a permanent worker and worked less than 40 hours per week, then the system should pay his or her salary and generate an absence report. Similarly, other test cases can be generated from the rest of the columns.
TABLE 9.13
- Pay Calculation Decision Table after Column Reduction
- Rules or Combinations
Conditions
- Values
- Y, N
- Y
- Y
- N
- N
- N
- N
C1
- Y, N
- Y
- N
- Y
- N
- N
- N
C2
- Y, N
- Y
- N
- N
C3
- Y, N
- Y
- N
C4
Effects
E 1
E2
E4
E4

<!-- p.284 -->
- FUNCTIONAL TESTING
TABLE 9.14
- Decision Table for Payment Calculation
- Rules or Combinations
Conditions
- Values
- Y, N
- Y
- Y
- N
- N
- N
- N
C1
- Y, N
- Y
- N
- Y
- N
- N
- N
C2
- Y, N
- Y
- N
- N
C3
- Y, N
- Y
- N
C4
Effects
E 1
E1
E2
E4
E4
Checksum

#### RANDOM TESTING
In the random testing approach, test inputs are selected randomly from the input domain of the system. We explain the idea of random testing with a simple example
- √ of computing
- X, where X is an integer. Suppose that the system will be used in an environment where the input X takes on all values from the interval [1, 108]
with equal likelihood and that the result must be accurate to within 2 × 10−4. In order to test this program, one can generate uniformly distributed pseudorandom integers within the interval [1, 108]. Then we execute the program on each of these inputs t and obtain the output zt. For each t, we compute zt and z2
- t and compare z2 t with t. If any of the outputs fails to be within 2 × 10−4 of the desired results, the program must be fixed and the test repeated. Based on the above example, random testing can be summarized as a four-step procedure [19]:

**Step 1:**
- The input domain is identified.

**Step 2:**
- Test inputs are selected independently from the domain.

**Step 3:**
- The system under test is executed on these inputs. The inputs constitute a random test set.

**Step 4:**
- The results are compared to the system specification. The test is a failure if any input leads to incorrect results; otherwise it is a success.
- Random testing corresponds to simple random sampling from the input domain [20]. If the distribution of the selected inputs (step 2) is the same as the distribution of inputs in the expected-use scenario (the operational profile), then statistical estimates for the reliability of the program can be obtained from test outcomes. Random testing gives us an advantage of easily estimating software reliability from test outcomes. Test inputs are randomly generated according to an

<!-- p.285 -->
- 9.7 RANDOM TESTING operational profile, and failure times are recorded. The data obtained from random testing can then be used to estimate reliability. Other testing methods cannot be used in this way to estimate software reliability.
- A large number of test inputs are typically required to get meaningful statistical results. Consequently, some kind of automation is required to generate a large number of inputs for random testing. For effective generation of a large set of inputs for statistical estimation, one needs to know the operational profile of the system. On the other hand, the expected results (step 4) are usually not obvious.
Computing expected outcomes becomes difficult if the inputs are randomly chosen.
Therefore, the technique requires good test oracles to ensure the adequate evaluation of test results. A test oracle is a mechanism that verifies the correctness of program outputs. The term test oracle was coined by William E. Howden [21]. An oracle provides a method to (i) generate expected results for the test inputs and (ii)
compare the expected results with the actual results of execution of the implementation under test (IUT). In other words, it consists of two parts: a result generator to obtain expected results and a comparator. Four common types of oracles are as follows [22]:
- Perfect Oracle: In this scheme, the system (IUT) is tested in parallel with a trusted system that accepts every input specified for the IUT and always produces the correct result. A trusted system is a defect-free version of the IUT.
- Gold Standard Oracle: A previous versions of an existing application system is used to generate expected results, as shown in Figure 9.9.
- Parametric Oracle: An algorithm is used to extract some parameters from the actual outputs and compare them with the expected parameter values, as shown in Figure 9.10.
- Statistical Oracle: It is a special case of a parametric oracle. In a statis- tical oracle, statistical characteristics of the actual test results are verified.
- Golden implementation
- Golden result
- Test case
- Pass or fail input
- Comparator
- Test input
- Implementation
- Actual result under test
Figure 9.9
- Gold standard oracle.
- Trusted
- Pass or fail
- Comparator algorithm
- Reference
- Test case parameters input
- Test input
- Actual parameters
- Output
- Actual result
- Implementation converter under test
Figure 9.10
- Parametric oracle.

<!-- p.286 -->
- FUNCTIONAL TESTING
- Moreover, the actual test results are random in the case of randomized software and random testing. Therefore, it is not possible to give an exact expected value. In this scheme, the expected statistical characteristic is compared with the actual test results. A statistical oracle does not check the actual output but only some characteristics of it. Therefore, a statistical oracle cannot decide whether or not a single test case passes. If a failure occurs, identification of the failure cannot be attributed to the success of a single test case; rather, the entire group of test cases is credited with the success. The decision of a statistical oracle is not always correct. In other words, at best the probability for a correct decision can be given.
- Figure 9.11 shows the structure of a statistical oracle [23]. It consists of a statistical analyzer and a comparator. The statistical analyzer computes var- ious characteristics that may be modeled as random variables and delivers it to the comparator. The comparator computes the empirical sample mean and the empirical sample variance of its inputs. Furthermore, expected val- ues and properties of the characteristics are computed by the comparator based on the distributional parameters of the random test input.
- In adaptive random testing the test inputs are

**Adaptive Random Testing** selected from the randomly generated set in such a way that these are evenly spread over the entire input domain. The goal is to select a small number of test inputs to detect the first failure. A number of random test inputs are generated, then the "best" one among them is selected. We need to make sure the selected new test input is not too close to any of the previously selected ones. That is, the selected test inputs should be distributed as spaced out as possible.
- An adaptive random testing technique proposed by Chen et al. [24] keeps two sets, namely, T and C, as follows:
- The executed set T is the set of distinct test inputs that have been selected and executed without revealing any failure.
- The candidate set C is a set of test inputs that are randomly selected.
Initially the set T is empty, and the first test input is randomly selected from the input domain. The set T is then incrementally updated with the selected element from the set C and executed until a failure is revealed. From the set C, an element that is farthest away from all the elements in the set T is selected as the next test input. The criterion "farthest away" can be defined as follows. Let
- Pass or fail
- Comparator
- Distributional parameters
- Random test input
- Characteristics generator
- Implementation
- Actual results
- Statistical under test analyzer
- Test case inputs
Figure 9.11
- Statistical oracle.

<!-- p.287 -->
- 9.8 ERROR GUESSING
T = {t1, t2, . . . , tn} be the executed set and C = {c1, c2, . . . , ck} be the candidate set such that C ∩T = φ. The criterion is to select the element ch such that, for all j ∈{1, 2, . . . , k} and j̸ = h,
- n n i=1 dist(ch, ti) ≥ min min i=1 dist(cj, ti)
where dist is defined as the Euclidean distance. In an m-dimensional input domain, for inputs a = (a1, a2, . . . , am) and b = (b1, b2, . . . , bm), dist(a, b) =
 m
- i=1(ai −bi)2. The rationale of this criterion is to evenly spread the test input by maximizing the minimum distance between the next test input and the already executed test cases.
- It should be noted that there are various ways to construct the candidate set
C giving rise to various versions of adaptive random testing. For example, a new candidate set can be constructed of size 10 each time a test input is selected. Empirical study shows that adaptive random testing does outperform ordinary random testing by 50% [24]. In the above comparison the performance metric is the size of the test suite used to detect the first failure.

#### ERROR GUESSING
Error guessing is a test case design technique where a test engineer uses experience to (i) guess the types and probable locations of defects and (ii) design tests specifically to reveal the defects. For example, if memory is allocated dynamically, then a good place to look for error is the portion of the code after the allocated memory is used—there is a possibility that unused memory is not deallocated.
An experienced test engineer can ask the question: Are all the allocated memory blocks correctly deallocated?
- Though experience is of much use in guessing errors, it is useful to add some structure to the technique. It is good to prepare a list of types of errors that can be uncovered. The error list can aid us in guessing where errors may occur. Such a list should be maintained from experience gained from earlier test projects. The following are the critical areas of the code where defects are most likely to be found:
- Different portions of the code have different complexity. One can measure code complexity by means of cyclomatic complexity. Portions of the code with a high cyclomatic complexity are likely to have defects. Therefore, it is productive to concentrate more efforts on those portions of code.
- The code that has been recently added or modified can potentially contain defects. The probability of inadvertently introducing defects with addition and modification of code is high.
- Portions of code with prior defect history are likely to be prone to errors.
- Such code blocks are likely to be defective, because of clustering tendency of the defects, despite the efforts to remove the defects by rewriting the code.

<!-- p.288 -->
- FUNCTIONAL TESTING
- Parts of a system where new, unproven technology has been used is likely to contain defects. For example, if the code has been automatically gen- erated from a formal specification of the system, then there is higher possibility of defects imbedded into the code.
- Portions of the code for which the functional specification has been loosely defined can be more defective.
- Code blocks that have been produced by novice developers can be defec- tive. If some developers have not been careful during coding in the past, then any code written by these developers should be examined in greater detail.
- Code segments for which a developer may have a low confidence level should receive more attention. The developers know the internal details of the system better than anyone else. Therefore, they should be quizzed on their comfort levels and more test effort be put on those areas where a developer feels less confident about their work.
- Areas where the quality practices have been poor should receive additional attention. An example of poor quality practice is not adequately testing a module at the unit level. Another example of poor quality practice is not performing code review for a critical part of a module.
- A module that involved many developers should receive more test effort.
- If several developers worked on a particular part of the code, there is a possibility of misunderstanding among different developers and, therefore, there is a good possibility of errors in these parts of the code.

#### CATEGORY PARTITION
The category partition method (CPM) is a generalization and formalization of a classical functional testing approach. The reader is reminded of the two steps of the classical functional testing approach: (i) partition the input domain of the functional unit to be tested into equivalence classes and (ii) select test data from each EC of the partition. The CPM [25] is a systematic, specification-based methodology that uses an informal functional specification to produce formal test specification.
The test designer's key job is to develop categories, which are defined to be the major characteristics of the input domain of the function under test. Each category is partitioned into ECs of inputs called choices. The choices in each category must be disjoint, and together the choices in each category must cover the input domain. In a later paper [26], Grochtmann and Grimm extend this approach by capturing the constraints using a tree structure to reduce the number of impossible test cases.
- The main advantage of this approach is the creation of a formal test specification written in languages such as test specification language (TSL) [27], Z
[28], [29], or testing and test control notation (TTCN) [30] to represent an informal or natural language formal specification. The formal test specification gives

<!-- p.289 -->
- 9.9 CATEGORY PARTITION the test engineer a logical way to control test generation and is easily modified to accommodate changes or mistakes in the functional specification. The use of Z allows more flexibility in the specification of constraints and more formalities in the representation.
- The category partition testing method is comprised of the following steps:

**Step 1:**

**Analyze the Specification**
- The method begins with the decomposition of a functional specification into functional units that can be separately tested. For each functional unit, identify the following:
- Parameters of the functional unit
- Characteristics of each parameter, that is, the elementary characteristics of the parameters that affect the execution of the unit
- Objects in the environment whose state might affect the operation of the functional unit
- Characteristics of each environment object
- Parameters are the explicit input to a functional unit, and environment conditions are the state characteristics of the system at the time of exe- cution of a functional specification.

**Step 2:**

**Identify Categories**
- A category is a classification of the major prop- erties (or characteristics) of a parameter or an environmental condition.
- Consider, for instance, a program PSORT that reads an input file F con- taining a variable-length array of values of arbitrary type. The expected output is a permutation of input with values sorted according to some total ordering criterion. The environmental condition for PSORT is sta- tus of F, which can be classified into three categories, namely Status of F = Does Not Exist, Status of F = Exists But Empty, and Status of
- F = Exists and Nonempty. The properties of the input parameter cate- gories for the PSORT are as follows: the array size, the type of elements, the minimum element value, the maximum element value, and the posi- tions in the array of the maximum and minimum values. Categories can be derived directly from the functional specification, implicit design information, or intuition of the test engineer. Often categories are derived from preconditions and type information about the input parameters and system state components.

**Step 3:**

**Partition Categories into Choices**
- Partition each category into distinct choices that include all the different kinds of values that are possible for the category. Each choice is an equivalent class of values assumed to have identical properties as far as testing and error detection capability are con- cerned. The choices must be disjoint and cover all the categories. While the categories are derived from a functional specification, the choices can be based on specification and the test engineer's past experience of designing effective test cases, such as error guessing.
- In the sorting program PSORT example, one possible way to parti- tion the category array size is size = 0, size = 1, 2 ⇐size ⇐100, and size > 100. These choices are based primarily on experience with likely

<!-- p.290 -->
- FUNCTIONAL TESTING errors. The selection of a single choice from each category determines a test frame, which is the basis for constructing the actual test cases. A test frame consists of a set of choices from the specification, with each category contributing either zero or one choice. Since the choices in dif- ferent categories frequently interact with each other in ways that affect the resulting test cases, the choices can be annotated with constraints (see next step) to indicate these relations. In the absence of constraints the number of potential test frames is the product of the number of choices in each category—and this is likely to be very large.

**Step 4:**

**Determine Constraints among Choices**
- Constraints are restrictions among the choices within different categories that can interact with one another. A typical constraint specifies that a choice from one category cannot occur together in a test frame with certain choices from another category. Choices and constraints are derived from the natural language functional specifications but can often be specified by formal methods, thus making their analysis easier to automate. With a careful specifica- tion of constraints, the number of potential test frames can be reduced to a manageable number.

**Step 5:**

**Formalize and Evaluate Test Specification**
- Specify the categories, choices, and constraints using a specification technique that is compatible with the test generation tool, such as TSL, Z, or TTCN, that produces test frames. Most test generation tools also provide automated techniques for evaluating the internal consistency of the formal specification. This evaluation often discovers errors or inconsistencies in the specification of constraints and sometimes leads to discovery of errors in the source functional specification.

**Step 6:**

**Generate and Validate Test Cases**
- The final step in the test produc- tion process is to transform the generated test frames into executable test cases. If the test specification includes postconditions that must be satisfied, then the tool verifies the postconditions. In case a reference implementation is available, the test cases can be validated by executing them and checking their results against the reference implementation.
- The validation of test cases is a labor-intensive process in the absence of a reference implementation [31].

#### SUMMARY
This chapter began with an introduction to the concept of functional testing, which consists of (i) precise identification of the domain of each input and each output variable, (ii) selection of values from a data domain having important properties, and (iii) combination of values of different variables. Next, we examined four different types of variables, namely, numeric, arrays, substructures, and strings.
Only functionally related subsets of input variables are considered to be combined

<!-- p.291 -->
- 9.10 SUMMARY to reduce the total number of input combinations [3, 4]. In this way, the total number of combinations of special values of the variables is reduced. Then, we discussed the scope and complexity of functional testing. Next, we introduced seven testing techniques as summarized in the following:
- Pairwise Testing: Pairwise testing requires that for a given numbers of input parameters to the system each possible combination of values for any pair of parameters be covered by at least one test case. It is a special case of combinatorial testing that requires n-way combinations be tested, n = 1, 2, . . . , N, where N is the total number of parameters in the system.
- We presented two popular pairwise test selection techniques, namely, OA and IPO.
- Equivalence Class Partitioning: The aim of EC partitioning is to divide the input domain of the system under test into classes (or groups) of test cases that have a similar effect on the system. Equivalence partitioning is a systematic method for identifying sets of interesting classes of input conditions to be tested. We provided guidelines to identify (i) ECs and (ii)
test data from the ECs that need to be executed.
- Boundary Value Analysis: The boundary conditions for each EC are ana- lyzed in order to generate test cases. Boundary conditions are predicates that apply directly on, above, and beneath the boundaries of input ECs and output ECs. We explained useful guidelines which are applicable to the input and the output conditions of the identified EC. These are useful in identifying quality test cases.
- Decision Tables: This is a simple but powerful technique to describe a complex system. A decision table comprises a set of conditions placed above a set of effects (or results) to perform in a matrix form. There exists a rule for each combination of conditions. Each rule comprises a Y (yes),
- N (no), or—(don't care) response and contains an associated list of effects.
- Thus, each rule of the decision table represents a test case.
- Random Testing: The random testing technique can be summarized as a four-step procedure:
- 1. The input domain is identified.
- 2. The test inputs are independently selected from this domain.
- 3. The system under test is executed on a random set of inputs.
- 4. The results are compared with the system specification.
- The test is a failure if any input leads to incorrect results; otherwise it is a success.
- The procedure requires a test oracle to ensure adequate evaluation of the test results. A test oracle tells us whether a test case passes or not. We discussed four standard types of oracles, namely, perfect, gold, parametric, and statistical. We also examined the concept of adaptive random testing in which test inputs are selected from a randomly generated set. These test

<!-- p.292 -->
- FUNCTIONAL TESTING inputs are evenly spread over the entire input domain in order to achieve a small number of test inputs to detect the first failure.
- Error Guessing: This is a test case design technique where the experience of the testers is used to (i) guess the type and location of errors and (ii)
design tests specifically to expose those errors. Error guessing is an ad hoc approach in designing test cases.
- Category Partition: The category partition methodology requires a test engineer to divide the functional specification into independent functional units that can be tested separately. This method identifies the input parame- ters and the environmental conditions, known as categories, by relying upon the guidance of the test engineer. Next, the test engineer decomposes each identified category into mutually exclusive choices that are used to describe the partition of the input within the category. Then the categories, choices, and constraints are specified using a formal specification language such as
- TSL. The specification is then processed to produce a set of test frames for the functional unit. The test engineer examines the test frames and deter- mines if any changes to the test specification are necessary. Finally, the test frames are converted to executable test cases.

#### LITERATURE REVIEW
The IPO algorithm discussed in this chapter has been implemented in a tool called
PairTest [8] which provides a graphical interface to make the tool easy to use. A test tool called automatic efficient test generator (AETG) was created at Telcordia and published in the following two articles:
- D. M. Cohen, S. R. Dalal, M. L. Fredman, and G. C. Patton, "The AETG
- System: An Approach to Testing Based on Combinatorial Design,"
- IEEE Transactions on Software Engineering, Vol. 23, No. 7, July 1997, pp.437–444.
- D. M. Cohen, S. R. Dalal, J. Parelius, and G. C. Patton, "The Combinatorial
- Design Approach to Automatic Test Generation," IEEE Software, Vol. 13,
- No. 5, September 1996, pp.83–89.
- The strategy used in this tool starts with an empty test suite and adds one test case at a time. The tool produces a number of candidate test cases according to a greedy algorithm and then selects one that covers the most uncovered pairs.
- Few topics related to software testing techniques seem to be more controversial than the question of whether it is efficient to use randomly generated test input data. The relative effectiveness of random testing (i.e., random selection of test inputs from the entire input domain) versus partition testing (i.e., dividing the input domain into nonoverlapping subdomains and selecting one test input from each subdomain) has been the subject of many research papers. The interested reader is referred to the following papers for some of these discussions:

<!-- p.293 -->
- REFERENCES
- T. Chen and Y. Yu, "On the Expected Number of Failures Detected by
- Subdomain Testing and Random Testing," IEEE Transactions on Software
- Engineering, Vol. 22, 1996, pp.109–119.
- J .W. Duran and S. C. Ntafos, "An Evaluation of Random Testing," IEEE
- Transactions on Software Engineering, Vol. 10, July 1984, pp.438–444.
- R. Hamlet and R. Taylor, "Partition Testing Does Not Inspire Confi- dence," IEEE Transactions on Software Engineering, Vol. 16, 1990, pp.1402–1411.
- W. Gutjahr, "Partition Testing versus Random Testing: The Influence of
- Uncertainty," IEEE Transactions on Software Engineering, Vol. 25, 1999, pp.661–674.
- E. J. Weyuker and B. Jeng, "Analyzing Partition Testing Strategies," IEEE
- Transactions on Software Engineering, Vol. 17, 1991, pp.703–711.
- The boundary value analysis technique produces test inputs near the boundaries to find failures caused by incorrect implementation of the boundaries. However, boundary value analysis can be adversely affected by coincidental correctness, that is, the system produces the the expected output, but for the wrong reason. The article by Rob M. Hierons ("Avoiding Coincidental Correctness in Boundary Value
Analysis," ACM Transactions on Software Engineering and Methodology, Vol. 15,
No. 3, July 2006, pp. 227–241) describes boundary value analysis that can be adapted in order to reduce the likelihood of coincidental correctness. The work described by the author can be seen as a formalization and generalization of work suggested by Lori A. Clarke, Johnette Hassell, and Debra J. Richardson ("A Close
Look at Domain Testing," IEEE Transactions on Software Engineering, Vol. 8,
No. 4, July 1982, pp. 380–390).

#### REFERENCES
1. W. E. Howden. Functional Program Testing. IEEE Transactions on Software Engineering, March
- 1980, pp. 162–169.
2. W. E. Howden. Functional Program Testing and Analysis. McGraw-Hill, New York, 1987.
3. W. E. Howden. Applicability of Software Validation Techniques to Scientific Programs. ACM
- Transactions on Software Engineering and Methodology, July 1980, pp. 307–320.
4. W. E. Howden. A Functional Approach to Program Testing and Analysis. IEEE Transactions on
- Software Engineering, October 1986, pp. 997–1005.
5. D. R. Kuhn, D. R. Wallace, and A. M. Gallo, Jr. Software Fault Interactions and Implications for
- Software Testing. IEEE Transactions on Software Engineering, June 2004, pp. 418–421.
6. M. Grindal, J. Offutt, and S. F. Andler. Combination Testing Strategies: A Survey. Journal of
- Software Testing, Verification, and Reliability, September 2005, pp. 97–133.
7. M. S. Phadke. Quality Engineering Using Robust Design. Prentice-Hall, Englewood Cliffs, NJ,
8. K. C. Tai and Y. Lei. A Test Generation Strategy for Pairwise Testing. IEEE Transactions on
- Software Engineering, January 1992, pp. 109–111.
9. L. Copeland. Object-Oriented Testing. Software Quality Engineering, STAR East, Orlando, FL,
- May 2001.
10. A. S. Hedayat, N. J. A. Sloane, and J. Stufken. Orthogonal Arrays: Theory and Applications,
- Springer Series in Statistics, Springer-Verlag, New York, 1999.

<!-- p.294 -->
- FUNCTIONAL TESTING
11. R. K. Roy. Design of Experiments Using the Taguchi Approach: 16 Steps to Product and Process
- Improvement. Wiley, New York, 2001.
12. B. Mandl. Orthogonal Latin Square: An Application of Experiment Design to Compiler Testing.
- Communications of the ACM , October 1985, pp. 1054–1058.
13. N. J. A. Sloane. A Library of Orthogonnal Arrays. Information Sciences Research Center, AT&T
- Shannon Labs, 2001. Available at http://www.research.att.com/∼njas/oadir/.
14. B. Beizer. Software Testing Techniques, 2nd ed. Van Nostrand Reinhold, New York, 1990.
15. D. Richardson and L. Clarke. A Partition Analysis Method to Increase Program Reliablity. In Pro-
- ceedings of the 5th International Conference Software Engineering, San Diego, CA, IEEE Computer
- Society Press, Piscataway, March 1981, pp. 244–253.
16. G. Myers. The Art of Software Testing, 2nd ed. Wiley, New York, 2004.
17. B. Beizer. Black Box Testing. Wiley, New York, 1995.
18. D. Thomas. Agile Programming: Design to Accommodate Change. IEEE Software, May/June 2005,
- pp. 14–16.
19. R. Hamlet. Random Testing. In Encyclopedia of Software Engineering, J. Marciniak, Ed. Wiley,
- New York, 1994, pp. 970–978.
20. W. Cochran. Sampling Techniques. Wiley, New York, 1977.
21. W. E. Howden. A Survey of Dynamic Analysis Methods. In Software Testing and Validation Tech-
- niques, 2nd ed., E. Miller and W. E. Howden, Eds. IEEE Computer Society Press, Los Alamito,
- CA, 1981.
22. R. V. Binder. Testing Object-Oriented Systems: Models, Patterns, and Tools. Addison-Wesley, Read-
- ing, MA, 2000.
23. J. Mayer and R. Guderlei. Test Oracles Using Statistical Methods. SOQUA/TECOS, Erfurt, Ger-
- many, 2004, pp. 179–189.
24. T. Y. Chen, H. Leung, and I. K. Mak. Adaptive Random Testing. Advances in Computer
- Science—ASIAN 2004, Higher-Level Decision Making, 9th Asian Computing Science Conference,
- Dedicated to Jean-Louis Lassez on the Occasion of His 5th Cycle Birthday, Chiang Mai, Thailand,
- December 8–10, 2004, M. J. Maher, Ed., Lecture Notes in Computer Science, Vol. 3321, Springer,
- Berlin/Heidelberg, 2004, pp. 320–329.
25. T. J. Ostrand and M. J. Balcer. The Category-Partition Method for Specifying and Generating
- Functional Tests. Communications of the ACM , June 1988, pp. 676–686.
26. M. Grochtmann and K. Grimm. Classification Trees for Partition Testing. Journal of Testing, Veri-
- fication, and Reliability, June 1993, pp. 63–82.
27. M. Balcer, W. Halsing, and T. J. Ostrand. Automatic Generation of Test Scripts from Formal Test
- Specification. In Proceeding of the Third Symposium on Software Testing, Analysis, and Verification,
- Key West, FL, ACM Press, New York, December 1989, pp. 210–218.
28. G. Laycock. Formal Specification and Testing: A Case Study. Journal of Testing, Verification, and
- Reliability, March 1992, pp. 7–23.
29. P. Ammann and J. Offutt. Using Formal Methods to Derive Test Frames in Category-Partition
- Testing. Paper presented at the Ninth Annual Conference on Computer Assurance, Gaithersburg,
- MD, June 1994, pp. 69–80.
30. C. Willcock, T. Deiss, S. Tobies, S. Keil, F. Engler, and S. Schulz. An Introduction to TTCN-3.
- Wiley, New York, 2005.
31. K. Naik and B. Sarikaya. Test Case Verification by Model Checking. Formal Methods in Systems
- Design, June 1993, pp. 277–321.

**Exercises**
1. (a) What is the central idea in Howden's theory of functional testing?
- (b) What is a functionally identifiable substructure?
- (c) All combinations of special values of input variables can lead to a large number of test cases being selected. What technique can be used to reduce the number of combinations of test cases?

<!-- p.295 -->
- REFERENCES
2. Consider the system S in Figure 9.7, which has three input parameters X, Y,
- and Z. Assume that set D, a set of input test data values, has been selected for each of the input variables such that D(X) = {True, False}, D(Y) = {0, 5}, and D(Z) = {P, Q, R}. Using the orthogonal array method discussed in this chapter, generate pairwise test cases for this system. Compare the results with the test suite generated using the IPO algorithm.
3. Discuss the drawback of the orthogonal array methodology compared to the
- IPO algorithm.
4. Consider the system S which can take n input parameters and each parameter
- can take on m values. For this system answer the following questions:
- (a) What is the maximum number of pairs a single test case for this system can cover?
- (b) In the best case, how many test cases can provide full pairwise coverage?
- (c) Calculate the total number of pairs the test suite must cover.
- (d) Suppose that n = 13 and m = 3. What is the minimum number of test cases to be selected to achieve pairwise coverage?
5. Consider the following triangle classification system, originally used by Myers
- [16]: The system reads in three positive values from the standard input. The three values A, B, and C are interpreted as representing the lengths of the sides of a triangle. The system then prints a message on the standard output saying whether the triangle is scalene, isosceles, equilateral, or right angled if a triangle can be formed. Answer the following questions for the above program:
- (a) What is the input domain of the system?
- (b) What are the input conditions?
- (c) Identify the equivalence classes for the system?
- (d) Identify test cases to cover the identified ECs?
6. Consider again the triangle classification program with a slightly different spec-
- ification: The program reads floating values from the standard input. The three values A, B, and C are interpreted as representing the lengths of the sides of a triangle. The program then prints a message to the standard output that states whether the triangle, if it can be formed, is scalene, isosceles, equilateral, or right angled. Determine the following for the above program:
- (a) For the boundary condition A + B > C case (scalene triangle), identify test cases to verify the boundary.
- (b) For the boundary condition A = C case (isosceles triangle), identify test cases to verify the boundary.
- (c) For the boundary condition A = B = C case (equilateral triangle), identify test cases to verify the boundary.
- (d) For the boundary condition A2 + B2 = C2 case (right-angle triangle), iden- tify test cases to verify the boundary.

<!-- p.296 -->
- FUNCTIONAL TESTING
- (e) For the nontriangle case, identify test cases to explore the boundary.
- (f) For nonpositive input, identify test points.
7. Consider the triangle classification specification. The system reads in three
- positive values from the standard input. The three values A, B, and C are interpreted as representing the lengths of the sides of a triangle. The system then prints a message to the standard output saying whether the triangle, if it can be formed, is scalene, isosceles, equilateral, or not a triangle. Develop a decision table to generate test cases for this specification.
8. What are the advantages and disadvantages of random testing?
9. What is a test oracle? What are the differences between a parametric oracle
- and a statistical oracle?
10. Discuss the similarity between the decision table–based and category
- partition–based testing methodology.
