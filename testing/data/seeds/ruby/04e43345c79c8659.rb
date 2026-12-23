    File.fnmatch('ca[x-z]', 'cat').should == false
    File.fnmatch('/ca[s][s-t]/rul[a-b]/[z]he/[x-Z]orld', '/cats/rule/the/World').should == false
