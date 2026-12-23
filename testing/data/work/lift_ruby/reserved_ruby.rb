def __local(scope, name)
    scope.local_variable_defined?(name) ? scope.local_variable_get(name) : nil
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
class Holder
    def _1_m(_1_kw: 0)
        v4 = _1_kw
        return v4
    end
    def _8_m(_8_kw: 1)
        v8 = _8_kw
        return v8
    end
    def _9_m(_9_kw: 2)
        v12 = _9_kw
        return v12
    end
    def it(it: 3)
        v16 = it
        return v16
    end
    def __method__(__method__: 4)
        v20 = __method__
        return v20
    end
    def __FILE__(__FILE__: 5)
        v24 = binding.local_variable_get(:__FILE__)
        return v24
    end
    def __LINE__(__LINE__: 6)
        v28 = binding.local_variable_get(:__LINE__)
        return v28
    end
    def BEGIN(bEGIN: 7)
        v32 = bEGIN
        return v32
    end
    def end(end: 8)
        v36 = binding.local_variable_get(:end)
        return v36
    end
    def class(class: 9)
        v40 = binding.local_variable_get(:class)
        return v40
    end
    def self(self: 10)
        v44 = binding.local_variable_get(:self)
        return v44
    end
    def nil(nil: 11)
        v48 = binding.local_variable_get(:nil)
        return v48
    end
    def defined?(defined_: 12)
        v52 = defined_
        return v52
    end
end
v54 = Holder.new()
v55 = v54._1_m()
puts(v55)
def _1_fn(v58)
    return v58
end
v61 = _1_fn("own")
puts(v61)
seq_scope ||= binding
v63 = __opaque(seq_scope, "1")
v64 = nil
v65 = v54._8_m()
puts(v65)
def _8_fn(v68)
    return v68
end
v71 = _8_fn("own")
puts(v71)
seq_scope ||= binding
v73 = __opaque(seq_scope, "1")
v74 = nil
v75 = v54._9_m()
puts(v75)
def _9_fn(v78)
    return v78
end
v81 = _9_fn("own")
puts(v81)
seq_scope ||= binding
v83 = __opaque(seq_scope, "1")
v84 = nil
v85 = v54.it()
puts(v85)
def it(v88)
    return v88
end
v91 = it("own")
puts(v91)
seq_scope ||= binding
v93 = __opaque(seq_scope, "1")
v94 = __local((seq_scope ||= binding), :it)
v95 = v54.__method__()
puts(v95)
def __method__(v98)
    return v98
end
v101 = __method__("own")
puts(v101)
seq_scope ||= binding
v103 = __opaque(seq_scope, "1")
v104 = __local((seq_scope ||= binding), :__method__)
v105 = v54.__FILE__()
puts(v105)
def __FILE___fn(v108)
    return v108
end
v111 = __FILE___fn("own")
puts(v111)
seq_scope ||= binding
v113 = __opaque(seq_scope, "1")
v114 = nil
v115 = v54.__LINE__()
puts(v115)
def __LINE___fn(v118)
    return v118
end
v121 = __LINE___fn("own")
puts(v121)
seq_scope ||= binding
v123 = __opaque(seq_scope, "1")
v124 = nil
v125 = v54.BEGIN()
puts(v125)
def BEGIN_fn(v128)
    return v128
end
v131 = BEGIN_fn("own")
puts(v131)
seq_scope ||= binding
v133 = __opaque(seq_scope, "1")
v134 = nil
v135 = v54.end()
puts(v135)
def end_fn(v138)
    return v138
end
v141 = end_fn("own")
puts(v141)
seq_scope ||= binding
v143 = __opaque(seq_scope, "1")
v144 = nil
v145 = v54.class()
puts(v145)
def class_fn(v148)
    return v148
end
v151 = class_fn("own")
puts(v151)
seq_scope ||= binding
v153 = __opaque(seq_scope, "1")
v154 = nil
v155 = v54.self()
puts(v155)
def self_fn(v158)
    return v158
end
v161 = self_fn("own")
puts(v161)
seq_scope ||= binding
v163 = __opaque(seq_scope, "1")
v164 = nil
v165 = v54.nil()
puts(v165)
def nil_fn(v168)
    return v168
end
v171 = nil_fn("own")
puts(v171)
seq_scope ||= binding
v173 = __opaque(seq_scope, "1")
v174 = nil
v175 = v54.defined?()
puts(v175)
def defined__fn(v178)
    return v178
end
v181 = defined__fn("own")
puts(v181)
seq_scope ||= binding
v183 = __opaque(seq_scope, "1")
v184 = nil
