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
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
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
v42 = (0 != nil)
v3 = { "k" => v42 }
puts("__FILE__")
v22 = nil
v4 = __copy(v22)
v7 = (((v4 ||= {})[v22] = 2) rescue __store(v4, v22, 2))
begin
    v51 = (v4 == 4)
    if v51
    end
    v19 = (!__php_true(v3))
    puts(v19)
    v20 = nil
    v20 = (v20 + 1 rescue __num(v20) + 1)
    if 5
        v45 = StandardError.new(Float::NAN)
        raise(v45)
    end
rescue StandardError => v67
end
v35 = 0
v54 = v35
v35 += 1
v45 = StandardError.new(Float::NAN)
v13 = v54[v45]
v10 = __copy(v13)
puts(v10)
v27 = nil
v14 = (v27 != nil)
puts(v14)
v62 = (v3 != nil)
v63 = (v4 != nil)
v64 = (v62 && v63)
v65 = (3 != nil)
v17 = (__php_true(v64) && v65)
puts(v17)
v19 = (!__php_true(v3))
puts(v19)
v20 = nil
puts(Float::NAN)
puts(nil)
v31 = nil
puts("k")
