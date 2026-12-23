    def foo(x = ($foo_self = self; nil)); end
    foo
    $foo_self.should == self
