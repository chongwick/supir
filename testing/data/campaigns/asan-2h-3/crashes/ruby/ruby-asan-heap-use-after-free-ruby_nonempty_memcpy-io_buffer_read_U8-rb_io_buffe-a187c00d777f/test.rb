def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v69 = nil.to_h()
v75 = v69.default_proc()
v77 = __assert(v75, nil)
case v77
    when __assert((Class.new().subclasses().size() <= 100))
        v5 = :ng
        begin
            v34 = IO::Buffer.for("Hello World")
            v35 = v34.dup()
            v93 = Class.new()
            v95 = proc do
                v96 = Class.new(v93)
            end
            begin
                v37 = :U8
                v40 = v35.each(v37) do
                    v39 = v35.free()
                end
            rescue StandardError => v42
            end
            v44 = v35.get_string()
            v45 = __assert(v44, "Hello World")
            v46 = v35.locked?()
            v47 = (!v46)
            v48 = __assert(v47)
        ensure
            v51 = self
            v52 = self.class()
            v50 = v52&.free()
        end
    when /te/
        v9 = :ng
    else
        v12 = :ok
end
