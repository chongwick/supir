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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
def __put(object, key, value)
    object[key] = value
rescue StandardError
    __store(object, key, value)
end
v3 = { 0 => 1 }
v4 = __copy(v3)
v36 = nil
v39 = nil
v39 = (v36 * v39 rescue __php_op(:*, v36, v39))
v38 = (v36 <= 1 rescue __php_op(:<=, v36, 1))
if v38
    v39 = 1
end
def fact_34(v36 = nil, *)
    v39 = nil
    return v39
end
v44 = (v36 - 5 rescue __php_op(:-, v36, 5))
v45 = fact_34(v44)
v7 = __put(v45, "k", Float::EPSILON)
puts(("A" * 65536))
puts(Float::NAN)
v61 = (v3 != nil)
v62 = (v4 != nil)
v63 = (v61 && v62)
v64 = (0 != nil)
v17 = (__php_true(v63) && v64)
puts(v17)
v19 = (!__php_true(v3))
puts(v19)
puts("__FILE__")
v22 = nil
puts(6)
v27 = nil
puts(nil)
v31 = nil
puts(nil)
