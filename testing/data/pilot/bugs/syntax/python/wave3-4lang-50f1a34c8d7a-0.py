class ObserverImpl_1:
    name = ""
    pass
    def __init__(self, v6="obj"):
        pass
        v7 = self
        v9 = ("$" + v6)
        v7.name = v9
    def update(self, v12):
        pass
        v13 = self
        v14 = v13.name
        v16 = (v14 + "->")
        v18 = (v16 + "__METHOD__")
        v20 = (v18 + "(")
        v21 = v12.getName()
        v22 = (v20 + v21)
        v24 = (v22 + ");\n")
        print(v24, end="")
    def getName(self):
        pass
        v27 = self
        v28 = v27.name
        return v28
class SubjectImpl_2:
    name = ""
    observers = []
    pass
    def __init__(self, v34="sub"):
        pass
        v35 = self
        v37 = ("$" + v34)
        v35.name = v37
    def attach(self, v40):
        pass
        v43 = ("$sub->" + "__METHOD__")
        v45 = (v43 + "(")
        v46 = v40.getName()
        v47 = (v45 + v46)
        v49 = (v47 + ");\n")
        print(v49, end="")
        v53 = v40
        v54 = (not v53)
        if v54:
            pass
            v56 = self
            v57 = v56.observers
            v57.append(v40)
            v56.observers = v57
    def detach(self, v61):
        pass
        v64 = ("$sub->" + "__METHOD__")
        v66 = (v64 + "(")
        v67 = v61.getName()
        v68 = (v66 + v67)
        v70 = (v68 + ");\n")
        print(v70, end="")
        v74 = v61
        class TestParserBase:

    def test_only_split_on_cr_lf(self):
        # The unicode line splitter splits on unicode linebreaks, which are
        # more numerous than allowed by the email RFCs; make sure we are only
        # splitting on those two.
        for parser in self.parsers:
            with self.subTest(parser=parser.__name__):
                msg = parser(
                    "Next-Line: not\x85broken\r\n"
                    "Null: not\x00broken\r\n"
                    "Vertical-Tab: not\vbroken\r\n"
                    "Form-Feed: not\fbroken\r\n"
                    "File-Separator: not\x1Cbroken\r\n"
                    "Group-Separator: not\x1Dbroken\r\n"
                    "Record-Separator: not\x1Ebroken\r\n"
                    "Line-Separator: not\u2028broken\r\n"
                    "Paragraph-Separator: not\u2029broken\r\n"
                    "\r\n",
                    policy=default,
                )
                self.assertEqual(msg.items(), [
                    ("Next-Line", "not\x85broken"),
                    ("Null", "not\x00broken"),
                    ("Vertical-Tab", "not\vbroken"),
                    ("Form-Feed", "not\fbroken"),
                    ("File-Separator", "not\x1Cbroken"),
                    ("Group-Separator", "not\x1Dbroken"),
                    ("Record-Separator", "not\x1Ebroken"),
                    ("Line-Separator", "not\u2028broken"),
                    ("Paragraph-Separator", "not\u2029broken"),
                ])
                self.assertEqual(msg.get_payload(), "")

    class MyMessage(EmailMessage):
        pass

    def test_custom_message_factory_on_policy(self):
        for parser in self.parsers:
            with self.subTest(parser=parser.__name__):
                MyPolicy = default.clone(message_factory=self.MyMessage)
                msg = parser("To: foo\n\ntest", policy=MyPolicy)
                self.assertIsInstance(msg, self.MyMessage)

    def test_factory_arg_overrides_policy(self):
        for parser in self.parsers:
            with self.subTest(parser=parser.__name__):
                MyPolicy = default.clone(message_factory=self.MyMessage)
                msg = parser("To: foo\n\ntest", Message, policy=MyPolicy)
                self.assertNotIsInstance(msg, self.MyMessage)
                self.assertIsInstance(msg, Message)
        v76 = (v119 != False)
        if v76:
            pass
            v78 = self
            v79 = v78.observers
            del v79[v74]
            v78.observers = v79
    def notify(self):
        pass
        v85 = ("$sub->" + "__METHOD__")
        v87 = (v85 + "();\n")
        print(v87, end="")
        v89 = self
        v90 = v89.observers
        for v92 in v90:
            pass
            v93 = self
            v94 = v92.update(v93)
    def getName(self):
        pass
        v96 = self
        v97 = v96.name
        return v97
v99 = SubjectImpl_2()
v101 = ObserverImpl_1("ob1")
v103 = ObserverImpl_1("ob2")
v105 = ObserverImpl_1("ob3")
v106 = v99.attach(v101)
v107 = v99.attach(v101)
v108 = v99.attach(v103)
v109 = v99.attach(v105)
v110 = v99.notify()
v111 = v99.detach(v105)
v112 = v99.notify()
v113 = v99.detach(v103)
v114 = v99.detach(v101)
v115 = v99.notify()
v116 = v99.attach(v105)
v117 = v99.notify()
