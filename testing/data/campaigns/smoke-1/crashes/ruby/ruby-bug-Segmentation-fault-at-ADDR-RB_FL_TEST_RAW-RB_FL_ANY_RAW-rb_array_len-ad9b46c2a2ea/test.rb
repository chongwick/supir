def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
def bar()
    v65 = []
    raise(v65)
end
seq_scope ||= binding
v20 = __opaque(seq_scope, "Module.new do\n" \
    "      def first = 0x6f56.instance_exec { super }\n" \
    "\n" \
    "      def itself = proc { super }\n" \
    "    end")
begin
    v22 = :first
    v23 = v20.instance_method(v22)
    v24 = []
    v25 = v23.bind_call(v24)
rescue StandardError => v27
    begin
        v53 = bar()
        return v53
    rescue StandardError => v56
        v57 = :ok
    end
end
v1 = "hedgehog"
v4 = v1.setbyte((-3), 108)
v6 = __assert(v1, "hedgelog")
v10 = nil
v11 = nil
v9 = "fooXbar".split("X")
v10, v11 = *v9
v15 = v11.setbyte((-1), 50)
v17 = __assert("ba2", v11)
v19 = __assert(v10, "foo")
