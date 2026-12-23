    File.fnmatch("a{0..3}b", "a0b", File::FNM_EXTGLOB).should == false
    File.fnmatch("a{0..3}b", "a1b", File::FNM_EXTGLOB).should == false
    File.fnmatch("a{0..3}b", "a2b", File::FNM_EXTGLOB).should == false
    File.fnmatch("a{0..3}b", "a3b", File::FNM_EXTGLOB).should == false
    File.fnmatch("{0..12}", "0", File::FNM_EXTGLOB).should == false
    File.fnmatch("{0..12}", "6", File::FNM_EXTGLOB).should == false
    File.fnmatch("{0..12}", "12", File::FNM_EXTGLOB).should == false
    File.fnmatch("{3..-2}", "3", File::FNM_EXTGLOB).should == false
    File.fnmatch("{3..-2}", "0", File::FNM_EXTGLOB).should == false
    File.fnmatch("{3..-2}", "-2", File::FNM_EXTGLOB).should == false
    File.fnmatch("{a..g}", "a", File::FNM_EXTGLOB).should == false
    File.fnmatch("{a..g}", "d", File::FNM_EXTGLOB).should == false
    File.fnmatch("{a..g}", "g", File::FNM_EXTGLOB).should == false
    File.fnmatch("{g..a}", "a", File::FNM_EXTGLOB).should == false
    File.fnmatch("{g..a}", "d", File::FNM_EXTGLOB).should == false
    File.fnmatch("{g..a}", "g", File::FNM_EXTGLOB).should == false
    File.fnmatch("escaping: {{,\\,,\\},\\{}", "escaping: {", File::FNM_EXTGLOB).should == false
    File.fnmatch("escaping: {{,\\,,\\},\\{}", "escaping: ,", File::FNM_EXTGLOB).should == false
    File.fnmatch("escaping: {{,\\,,\\},\\{}", "escaping: }", File::FNM_EXTGLOB).should == false
    File.fnmatch("escaping: {{,\\,,\\},\\{}", "escaping: {", File::FNM_EXTGLOB).should == false
