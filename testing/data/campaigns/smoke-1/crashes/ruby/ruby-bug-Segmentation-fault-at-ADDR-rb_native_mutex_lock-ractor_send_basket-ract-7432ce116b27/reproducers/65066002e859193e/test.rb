SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __klass(object)
    Module === object ? object : object.class
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __static_set(object, name, value)
    __klass(object).class_variable_set(:"@@#{__clean(name)}", value)
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
class C
    def self.iv1()
        v30 = C.iv3()
        v24 = __static_set(C, "iv1_", "")
        v7 = (v30 ? "instance-variable" : v24)
        return v7
    end
    def self.iv2()
        v66 = []
        v67 = []
        begin
            v114 = 0
            while (v67 < 1)
                v114 += 1
                v117 = (v114 > 1000)
                if v117
                    break
                end
                v73 = (v67 > 0)
                if v73
                    break
                end
                v67 = (v67 + 1)
                begin
                    begin
                        redo
                    ensure
                        v82 = :ok
                        v83 = __append((v66 ||= []), v82)
                    end
                ensure
                    v85 = :ok2
                    v86 = __append((v66 ||= []), v85)
                end
            end
        ensure
            v88 = :last
            v89 = __append((v66 ||= []), v88)
        end
        v10 = :"@iv2_"
        v11 = C.instance_variable_defined?(v10)
        v14 = (v11 ? "instance-variable" : nil)
        return v14
    end
    def self.iv3()
        v27 = proc do
            v28 = C.iv1()
            v29 = C.iv2()
            v30 = C.iv3()
            v31 = [v28, v29, v30]
            next v31
        end
        v64 = Ractor.new(&v27)
        v65 = v64.value()
        v17 = :"@iv3_"
        v18 = C.instance_variable_defined?(v17)
        v21 = (v18 ? "instance-variable" : nil)
        return v21
        begin
            begin
            ensure
                v106 = :ok
                v107 = __append((v65 ||= []), v106)
            end
        ensure
            v109 = :ok2
            v110 = __append((v65 ||= []), v109)
        end
    end
end
v24 = __static_set(C, "iv1_", "")
v26 = __static_set(C, "iv2_", 42)
v27 = proc do
    v28 = C.iv1()
    v29 = C.iv2()
    v30 = C.iv3()
    v31 = [v28, v29, v30]
    next v31
end
v33 = Ractor.new(&v27)
v34 = v33.value()
