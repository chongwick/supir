SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __store(object, key, value)
    case object
    when nil, true, false, Numeric, Symbol, String then value
    when Array then Integer === key ? value : __prop_set(object, key, value)
    else __prop_set(object, key, value)
    end
rescue *SEQ_TOLERATED
    value
end
v3 = { (-Float::INFINITY) => 1 }
def twice()
    v49 = yield(1)
    v75 = 3
    v51 = yield(2)
    return v51
end
v4 = __copy(v3)
v7 = (((v4 ||= {})["k"] = 2) rescue __store(v4, "k", 2))
v9 = v3["zz"]
v10 = __copy(v9)
puts(v10)
v13 = v3["k"]
v14 = (v13 != nil)
puts(v14)
v92 = (v3 != nil)
v93 = (v4 != nil)
v94 = (v92 && v93)
v95 = (0 != nil)
v17 = (__php_true(v94) && v95)
puts(v17)
v19 = (!__php_true(v3))
puts(v19)
puts("__FILE__")
v23 = {}
puts(v23)
v27 = nil
puts(nil)
v31 = nil
puts(nil)
