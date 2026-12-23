def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
begin
    seq_scope ||= binding
v20 = __opaque(seq_scope, "Module.new do\n" \
    "      def first = 0x6f56.instance_exec { super }\n" \
    "\n" \
    "      def itself = proc { super }\n" \
    "    end")
    v22 = :first
    v23 = v20.instance_method(v22)
    v24 = []
    v25 = v23.bind_call(v24)
rescue StandardError => v67
end
