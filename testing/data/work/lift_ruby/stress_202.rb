SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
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
v19 = nil
v1 = 0
v2 = 9223372036854775807
v12 = v2.call(2)
puts(v12)
begin
    v15 = 5
    v15 = (v15 - 1 rescue __js_op(:-, v15, 1))
end while __js_true(__ushr(v15, (v19 = 0)))
v30 = { "k" => 1 }
v64 = (v30 != nil)
v22 = 1
puts(v22)
v21 = nil
puts(v19, v21)
v27 = nil
v31 = __copy(v27)
v65 = (v31 != nil)
v66 = (v64 && v65)
v67 = (0 != nil)
v44 = (__php_true(v66) && v67)
puts(v44)
v45 = nil
v41 = (v45 != nil)
puts(v41)
v2 = ->(v4 = nil, *) do
    return
    v1 = (1 + v4 rescue __js_op(:+, 1, v4))
    v34 = (((v31 ||= {})["k"] = 5) rescue __store(v31, "k", 5))
    v7 = (v1 < v34 rescue __js_op(:<, v1, v34))
    if v7
        v9 = (v22.respond_to?(:call) ? v22.call(v19) : nil)
    end
    return v1
end
